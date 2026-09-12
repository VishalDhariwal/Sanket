"""NASA FIRMS live ingest.

FIRMS NRT publishes roughly every 3 hours, so this polls on a TTL rather than
continuously. Every fetch is normalised into one schema regardless of sensor,
because VIIRS and MODIS disagree on column names for the same physical quantity.
"""
from __future__ import annotations

import io
import logging
import threading
import time
from dataclasses import dataclass, field

import pandas as pd
import requests

from . import config

log = logging.getLogger("sanket.firms")

AREA_URL = "https://firms.modaps.eosdis.nasa.gov/api/area/csv/{key}/{source}/{bbox}/{days}"

# VIIRS reports bright_ti4 (the 4 micron channel, in kelvin); MODIS reports
# `brightness` for the same idea. The models were trained on brightness
# temperature in kelvin, so both map onto one column.
BRIGHTNESS_CANDIDATES = ["bright_ti4", "brightness", "bright_t31", "bright_ti5"]


@dataclass
class Feed:
    detections: pd.DataFrame = field(default_factory=pd.DataFrame)
    raw_detections: pd.DataFrame = field(default_factory=pd.DataFrame)
    fetched_at: float = 0.0
    sources_ok: list[str] = field(default_factory=list)
    sources_failed: list[dict] = field(default_factory=list)
    stale: bool = True
    note: str = "never fetched"

    @property
    def age_s(self) -> float:
        return time.time() - self.fetched_at if self.fetched_at else float("inf")


_FEED = Feed()
_LOCK = threading.Lock()


def _normalise(df: pd.DataFrame, source: str) -> pd.DataFrame:
    out = pd.DataFrame()
    out["latitude"] = pd.to_numeric(df.get("latitude"), errors="coerce")
    out["longitude"] = pd.to_numeric(df.get("longitude"), errors="coerce")
    out["frp"] = pd.to_numeric(df.get("frp"), errors="coerce")

    bright = None
    for c in BRIGHTNESS_CANDIDATES:
        if c in df.columns:
            bright = pd.to_numeric(df[c], errors="coerce")
            out["brightness_source_column"] = c
            break
    out["brightness"] = bright if bright is not None else pd.NA

    conf = df.get("confidence")
    if conf is not None:
        # VIIRS gives l/n/h, MODIS gives 0-100
        num = pd.to_numeric(conf, errors="coerce")
        mapped = conf.astype(str).str.lower().map({"l": 30.0, "n": 65.0, "h": 90.0})
        out["confidence"] = num.fillna(mapped)
    else:
        out["confidence"] = pd.NA

    dn = df.get("daynight")
    out["daynight"] = dn.astype(str).str.upper() if dn is not None else "U"
    out["is_night"] = (out["daynight"] == "N").astype(float)
    out["acq_date"] = df.get("acq_date").astype(str) if "acq_date" in df else ""
    raw_time = df.get("acq_time")
    out["acq_time"] = (raw_time.astype(str).str.zfill(4) if raw_time is not None else "0000")
    out["satellite"] = df.get("satellite", pd.Series([source] * len(df))).astype(str)
    out["source"] = source
    out["acq_datetime"] = pd.to_datetime(
        out["acq_date"] + " " + out["acq_time"].str.slice(0, 2) + ":" +
        out["acq_time"].str.slice(2, 4), errors="coerce", utc=True)
    out = out.dropna(subset=["latitude", "longitude"])
    return out.reset_index(drop=True)


def fetch(force: bool = False) -> Feed:
    """Fetch every configured source. Partial failure is reported, never fatal."""
    global _FEED
    with _LOCK:
        if not force and _FEED.age_s < config.POLL_TTL_S and len(_FEED.detections):
            return _FEED

        if not config.FIRMS_MAP_KEY:
            _FEED = Feed(
                detections=_FEED.detections, fetched_at=_FEED.fetched_at,
                stale=True,
                note=("No FIRMS map key. Set FIRMS_MAP_KEY (or NASA_FIRMS_MAP_KEY) in the "
                      "environment — get one free at "
                      "https://firms.modaps.eosdis.nasa.gov/api/map_key/"))
            log.warning(_FEED.note)
            return _FEED

        frames, ok, failed = [], [], []
        for src in config.FIRMS_SOURCES:
            url = AREA_URL.format(key=config.FIRMS_MAP_KEY, source=src,
                                  bbox=config.FIRMS_BBOX, days=config.FIRMS_DAYS)
            try:
                r = requests.get(url, timeout=config.FIRMS_TIMEOUT_S)
                r.raise_for_status()
                text = r.text.strip()
                if not text or text.lower().startswith(("invalid", "error")):
                    failed.append({"source": src, "error": text[:160] or "empty response"})
                    continue
                df = pd.read_csv(io.StringIO(text))
                if df.empty:
                    ok.append(src)
                    continue
                frames.append(_normalise(df, src))
                ok.append(src)
                log.info("FIRMS %s: %d detections", src, len(df))
            except Exception as exc:  # noqa: BLE001
                failed.append({"source": src, "error": str(exc)[:200]})
                log.warning("FIRMS %s failed: %s", src, exc)

        if not frames:
            _FEED = Feed(
                detections=_FEED.detections, fetched_at=_FEED.fetched_at,
                sources_ok=ok, sources_failed=failed, stale=True,
                note=("No source returned data. Serving the previous feed if there was one. "
                      "Check the map key and outbound network access."))
            return _FEED

        det = pd.concat(frames, ignore_index=True)
        # 1. Unmodified authentic NASA FIRMS detections across entire bbox
        raw_det = det.drop_duplicates(
            subset=["latitude", "longitude", "acq_date", "acq_time"], keep="first")
        raw_det = raw_det.sort_values("acq_datetime", ascending=False).reset_index(drop=True)
        raw_det.insert(0, "detection_id", [f"raw_{i}" for i in range(len(raw_det))])

        # 2. Sovereign territory partition for SANKET industrial scoring
        lat = det.latitude
        lon = det.longitude
        sl_mask = (lat >= 5.8) & (lat <= 9.85) & (lon >= 79.65) & (lon <= 82.0)
        ocean_mask = (lat < 8.0) & (lon < 91.0)
        china_north = lat > 35.7
        tibet_east = (lon >= 88.5) & (lat > 29.5)
        tibet_central = (lon >= 80.0) & (lon < 88.5) & (lat > 30.5)
        tibet_west = (lon >= 78.5) & (lon < 80.0) & (lat > 31.8)
        china_east = lon > 97.4
        pak_jammu = (lat >= 32.3) & (lon < 74.85)
        pak_gurdaspur = (lat >= 31.9) & (lat < 32.3) & (lon < 74.85)
        pak_amritsar = (lat >= 31.6) & (lat < 31.9) & (lon < 74.60)
        pak_tarntaran = (lat >= 31.1) & (lat < 31.6) & (lon < 74.57)
        pak_ferozepur = (lat >= 30.8) & (lat < 31.1) & (lon < 74.45)
        pak_fazilka = (lat >= 30.3) & (lat < 30.8) & (lon < 74.00)
        pak_abohar = (lat >= 29.8) & (lat < 30.3) & (lon < 73.80)
        pak_rajasthan_n = (lat >= 28.5) & (lat < 29.8) & (lon < 73.00)
        pak_rajasthan_c = (lat >= 26.5) & (lat < 28.5) & (lon < 70.20)
        pak_rajasthan_s = (lat >= 24.0) & (lat < 26.5) & (lon < 69.80)
        pak_kutch = (lat >= 23.0) & (lat < 24.0) & (lon < 68.60)
        pak_far_west = lon < 68.1
        west_foreign = (pak_jammu | pak_gurdaspur | pak_amritsar | pak_tarntaran |
                        pak_ferozepur | pak_fazilka | pak_abohar | pak_rajasthan_n |
                        pak_rajasthan_c | pak_rajasthan_s | pak_kutch | pak_far_west)
        foreign_mask = sl_mask | ocean_mask | china_north | tibet_east | tibet_central | tibet_west | china_east | west_foreign
        det = det[~foreign_mask].reset_index(drop=True)

        # the same fire seen by two satellites in the same minute is one detection
        det = det.drop_duplicates(
            subset=["latitude", "longitude", "acq_date", "acq_time"], keep="first")
        det = det.sort_values("acq_datetime", ascending=False).reset_index(drop=True)
        det.insert(0, "detection_id", [f"d{i}" for i in range(len(det))])
        _FEED = Feed(detections=det, raw_detections=raw_det, fetched_at=time.time(), sources_ok=ok,
                     sources_failed=failed, stale=False,
                     note=f"{len(raw_det)} raw FIRMS detections ({len(det)} India sovereign) from {len(ok)} source(s)")
        log.info("FIRMS feed: %s", _FEED.note)
        try:
            from . import db
            db.archive_detections(det)
        except Exception as exc:
            log.warning("PostgreSQL detections archiving skipped: %s", exc)
        return _FEED


def current() -> Feed:
    return _FEED


def status() -> dict:
    f = _FEED
    return {
        "detections": int(len(f.detections)),
        "fetched_at_epoch": f.fetched_at or None,
        "age_seconds": None if f.age_s == float("inf") else round(f.age_s, 1),
        "stale": f.stale or f.age_s > config.POLL_TTL_S,
        "sources_ok": f.sources_ok,
        "sources_failed": f.sources_failed,
        "bbox": config.FIRMS_BBOX,
        "days": config.FIRMS_DAYS,
        "key_present": bool(config.FIRMS_MAP_KEY),
        "note": f.note,
    }
