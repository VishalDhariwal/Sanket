"""The two scoring paths, and the reasons they are different.

ANOMALY (live, real-time)
    A detection near a registered facility is assembled with the day's other
    detections at that facility into an event, then compared against that
    facility's own past-only baseline from the serving pack. This is the model
    doing what it was built and measured to do.

CLASSIFICATION (reference lookup, NOT live inference)
    The classifier's 36 inputs summarise a cell's multi-year history. They cannot
    be derived from a detection that arrived minutes ago. So a detection is
    snapped to its cell and that cell's precomputed score is read. A detection
    that snaps to no cell is reported NEW_LOCATION and left unscored, because the
    honest answer is that we have never seen this place before.
"""
from __future__ import annotations

import logging

import numpy as np
import pandas as pd

from . import firms, pack

log = logging.getLogger("sanket.scoring")

ANOMALY_STATUS = ("NORMAL", "ANOMALOUS", "INSUFFICIENT_HISTORY")
CELL_STATUS = ("SCORED", "OUT_OF_SCOPE", "NEW_LOCATION", "NO_PACK")

BASELINE_COLS = [
    "base_frp_median", "base_frp_sd", "base_bright_median", "base_bright_sd",
    "base_night", "base_obs", "base_frp_median_90d", "prior_90d", "prior_detections",
]


# ---------------------------------------------------------------- assembly
def assemble_events(det: pd.DataFrame, b: pack.Bundles) -> pd.DataFrame:
    """Group detections into facility-days, per the pack manifest's event_assembly spec.

    Scoring a raw pixel would force observation_count to 1 and night_fraction_event
    to a hard 0 or 1, distorting two of the model's eight inputs. The training data
    described events, so serving must too.
    """
    if det.empty or not b.facilities_ready:
        return pd.DataFrame()
    fi, fd = b.snap_facilities(det.latitude.to_numpy(), det.longitude.to_numpy())
    d = det.copy()
    d["facility_idx"] = fi
    d["facility_m"] = fd
    d = d[d.facility_idx >= 0]
    if d.empty:
        return pd.DataFrame()
    fac = b.facilities
    d["facility_id"] = fac.facility_id.to_numpy()[d.facility_idx]
    ev = (d.groupby(["facility_id", "acq_date"], as_index=False)
            .agg(frp_mean=("frp", "mean"),
                 frp_max=("frp", "max"),
                 brightness_mean=("brightness", "mean"),
                 observation_count=("frp", "size"),
                 night_fraction_event=("is_night", "mean"),
                 latitude=("latitude", "mean"),
                 longitude=("longitude", "mean"),
                 facility_m=("facility_m", "min"),
                 satellites=("satellite", lambda s: sorted(set(s.astype(str)))),
                 last_seen=("acq_datetime", "max"),
                 detection_ids=("detection_id", list)))
    keep = ["facility_id", "facility_name", "facility_type", "lat", "lon", "servable",
            "months_seen", "frp_p99", "first_seen", "last_seen"] + BASELINE_COLS
    keep = [c for c in keep if c in fac.columns]
    ev = ev.merge(fac[keep], on="facility_id", how="left", suffixes=("", "_fac"))
    return ev


# ---------------------------------------------------------------- anomaly
def score_events(ev: pd.DataFrame, b: pack.Bundles) -> pd.DataFrame:
    if ev.empty:
        return ev
    if not b.models_ready:
        ev = ev.copy()
        ev["anomaly_score"] = np.nan
        ev["status"] = "INSUFFICIENT_HISTORY"
        ev["status_reason"] = "models not loaded"
        return ev

    missing = [c for c in BASELINE_COLS if c not in ev.columns]
    if missing:
        ev = ev.copy()
        ev["anomaly_score"] = np.nan
        ev["status"] = "INSUFFICIENT_HISTORY"
        ev["status_reason"] = f"pack lacks baseline columns: {missing[:4]}"
        return ev

    scored = b.sanket.score_facility_events(ev, derive=True)
    thr = b.anomaly_threshold
    servable = (ev["servable"].fillna(False).to_numpy()
                if "servable" in ev.columns else np.zeros(len(ev), dtype=bool))
    s = scored["anomaly_score"].to_numpy()
    status = np.where(s >= thr, "ANOMALOUS", "NORMAL")
    status = np.where(servable, status, "INSUFFICIENT_HISTORY")
    scored["status"] = status
    scored["status_reason"] = np.where(
        servable, "",
        "facility has too little history to be judged against itself "
        "(needs >= 50 prior detections over >= 6 months)")
    # how far above its own normal, in plain terms
    with np.errstate(divide="ignore", invalid="ignore"):
        scored["frp_vs_baseline"] = (
            scored.frp_mean.to_numpy() / np.where(
                scored.base_frp_median.to_numpy() == 0, np.nan,
                scored.base_frp_median.to_numpy()))
    scored["exceeds_detection_floor"] = scored["frp_vs_baseline"] >= 3.0
    scored["margin"] = scored["anomaly_score"] - thr
    return scored


# ---------------------------------------------------------------- classifier
def attach_cell_context(det: pd.DataFrame, b: pack.Bundles) -> pd.DataFrame:
    if det.empty:
        return det
    d = det.copy()
    if not b.cells_ready:
        d["cell"] = None
        d["cell_status"] = "NO_PACK"
        d["industrial_score"] = np.nan
        d["industrial_rank"] = pd.NA
        return d
    ci, cd = b.snap_cells(d.latitude.to_numpy(), d.longitude.to_numpy())
    d["cell_snap_m"] = np.round(cd, 1)
    cells = b.cells
    hit = ci >= 0
    # a cell can exist and still be outside what the classifier is entitled to score
    safe_idx = np.clip(ci, 0, len(cells) - 1)
    in_scope = (cells["in_scope"].to_numpy()[safe_idx] if "in_scope" in cells.columns
                else np.ones(len(d), dtype=bool))
    scoreable = hit & in_scope
    d["cell_status"] = np.where(~hit, "NEW_LOCATION",
                                np.where(in_scope, "SCORED", "OUT_OF_SCOPE"))
    d["cell_scope_note"] = np.where(
        d["cell_status"] == "OUT_OF_SCOPE",
        "This cell is not built-up. The classifier was trained to tell factory from town and "
        "is not valid here, so it is deliberately left unscored.",
        np.where(d["cell_status"] == "NEW_LOCATION",
                 "No multi-year history at this location, so there is nothing to score.", ""))
    for col, out in (("cell", "cell"), ("industrial_score", "industrial_score"),
                     ("industrial_rank", "industrial_rank"),
                     ("industrial_pct", "industrial_pct"),
                     ("events_total", "cell_events_total"),
                     ("years_active", "cell_years_active"),
                     ("months_total", "cell_months_total"),
                     ("heavy_name", "nearest_heavy_name"),
                     ("heavy_m", "nearest_heavy_m")):
        if col not in cells.columns:
            continue
        vals = cells[col].to_numpy()
        taken = vals[safe_idx]
        # history is factual and shown for any matched cell; the SCORE is gated on scope
        gate = scoreable if col in ("industrial_score", "industrial_rank",
                                    "industrial_pct") else hit
        if taken.dtype == object:
            d[out] = np.where(gate, taken, None)
        else:
            d[out] = np.where(gate, taken.astype("float64"), np.nan)

    # Environmental context (land cover fractions from nearest characterized cell up to 25 km)
    if b._cell_tree is not None and not d.empty:
        q = np.radians(np.column_stack([d.latitude.to_numpy(), d.longitude.to_numpy()]))
        d_cell, i_cell = b._cell_tree.query(q, k=1)
        dist_lc_m = d_cell[:, 0] * pack.EARTH_R_M
        c_idx = np.clip(i_cell[:, 0], 0, len(cells) - 1)
        hit_lc = dist_lc_m <= 25000.0

        d["frac_crop"] = np.where(hit_lc & ("frac_crop" in cells.columns),
                                  np.round(cells["frac_crop"].to_numpy()[c_idx], 3), 0.0)
        d["frac_tree"] = np.where(hit_lc & ("frac_tree" in cells.columns),
                                  np.round(cells["frac_tree"].to_numpy()[c_idx], 3), 0.0)
        d["frac_built"] = np.where(hit_lc & ("frac_built" in cells.columns),
                                   np.round(cells["frac_built"].to_numpy()[c_idx], 3), 0.0)
    else:
        d["frac_crop"] = 0.0
        d["frac_tree"] = 0.0
        d["frac_built"] = 0.0

    # 5 km radius industrial facility proximity
    if b.facilities_ready and b._fac_tree is not None and not d.empty:
        q = np.radians(np.column_stack([d.latitude.to_numpy(), d.longitude.to_numpy()]))
        d_fac, i_fac = b._fac_tree.query(q, k=1)
        fac_dist_m = d_fac[:, 0] * pack.EARTH_R_M
        f_idx = np.clip(i_fac[:, 0], 0, len(b.facilities) - 1)
        fac_hit_5k = fac_dist_m <= 5000.0

        fac_names = b.facilities["facility_name"].to_numpy()
        d["nearest_heavy_name"] = np.where(fac_hit_5k, fac_names[f_idx], d.get("nearest_heavy_name", None))
        d["nearest_heavy_m"] = np.where(fac_hit_5k, np.round(fac_dist_m, 1), d.get("nearest_heavy_m", np.nan))

    return d


def watchlist(limit: int = 100) -> pd.DataFrame:
    """The classifier's actual product: a ranked queue, inside its validated scope."""
    b = pack.load()
    c = b.cells_in_scope
    if c.empty:
        return c
    cols = [x for x in ["cell", "lat", "lon", "industrial_score", "industrial_rank",
                        "industrial_pct", "heavy_m", "heavy_name", "frac_built",
                        "events_total", "months_total", "years_active", "last_event_at"]
            if x in c.columns]
    # sort on the score, not the nullable rank: equivalent, and dtype-proof
    return c.sort_values("industrial_score", ascending=False).head(limit)[cols]


# ---------------------------------------------------------------- top level
def live_view(force: bool = False, limit: int = 3000) -> dict:
    b = pack.load()
    feed = firms.fetch(force=force)
    det = feed.detections
    if len(det) > limit:
        det = det.head(limit)
    det = attach_cell_context(det, b)
    ev = assemble_events(det, b)
    ev = score_events(ev, b) if not ev.empty else ev

    # fold the facility verdict back onto the detections that produced it
    if not ev.empty and "detection_ids" in ev.columns:
        m = {}
        for _, r in ev.iterrows():
            for did in (r.detection_ids or []):
                m[did] = (r.facility_id, r.get("facility_name"), r.status,
                          float(r.anomaly_score) if pd.notna(r.anomaly_score) else None)
        det["facility_id"] = det.detection_id.map(lambda x: m.get(x, (None,) * 4)[0])
        det["facility_name"] = det.detection_id.map(lambda x: m.get(x, (None,) * 4)[1])
        det["facility_status"] = det.detection_id.map(lambda x: m.get(x, (None,) * 4)[2])
        det["anomaly_score"] = det.detection_id.map(lambda x: m.get(x, (None,) * 4)[3])
    else:
        for c in ("facility_id", "facility_name", "facility_status", "anomaly_score"):
            det[c] = None

    # Attach SANKET_FIRETYPE_v1 classification if available
    if b.firetype_ready and not det.empty:
        ft_out = b.firetype.classify_live(det)
        for col in ("fire_type", "tier", "snap_m", "confidence"):
            if col in ft_out.columns:
                det[col] = ft_out[col].to_numpy()
        # use firetype cell if cell was not already snapped
        if "cell" in ft_out.columns:
            det["cell"] = np.where(det["cell"].notna(), det["cell"], ft_out["cell"].to_numpy())
    else:
        for col in ("fire_type", "tier"):
            if col not in det.columns:
                det[col] = None

    return {"detections": det, "events": ev, "feed": feed, "bundles": b}


def alerts(force: bool = False, limit: int = 100) -> pd.DataFrame:
    v = live_view(force=force)
    ev = v["events"]
    if ev.empty or "status" not in ev.columns:
        return pd.DataFrame()
    a = ev[ev.status == "ANOMALOUS"].copy()
    if a.empty:
        return a
    return a.sort_values("anomaly_score", ascending=False).head(limit)
