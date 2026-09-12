"""Loads the two bundles and exposes lookups the scoring layer needs.

Nothing here computes features from scratch. The classifier's 36 inputs are
multi-year cell summaries that only the Colab pipeline can build; this module
reads the precomputed table and snaps live detections onto it.
"""
from __future__ import annotations

import json
import logging
import math
import pathlib
import sys
import threading
from dataclasses import dataclass, field
from typing import Any

import numpy as np
import pandas as pd

from . import config

log = logging.getLogger("sanket.pack")
EARTH_R_M = 6371008.8


@dataclass
class LoadProblem:
    what: str
    detail: str


@dataclass
class Bundles:
    """Everything loaded from disk, plus an honest account of what is missing."""

    release_dir: pathlib.Path | None = None
    pack_dir: pathlib.Path | None = None
    firetype_dir: pathlib.Path | None = None
    sanket: Any = None                      # sanket_infer.Sanket
    firetype: Any = None                    # sanket_firetype.FireType
    contract: dict = field(default_factory=dict)
    firetype_contract: dict = field(default_factory=dict)
    manifest: dict = field(default_factory=dict)
    cells: pd.DataFrame | None = None
    cell_types: pd.DataFrame | None = None
    facilities: pd.DataFrame | None = None
    facility_cells: pd.DataFrame | None = None
    sklearn_expected: str | None = None
    sklearn_actual: str | None = None
    _cell_tree: Any = None
    _cell_types_tree: Any = None
    _fac_tree: Any = None
    problems: list[LoadProblem] = field(default_factory=list)

    # ---------------------------------------------------------------- state
    @property
    def models_ready(self) -> bool:
        return self.sanket is not None

    @property
    def firetype_ready(self) -> bool:
        return self.firetype is not None and self.cell_types is not None and len(self.cell_types) > 0

    @property
    def cells_ready(self) -> bool:
        return self.cells is not None and len(self.cells) > 0

    @property
    def cells_in_scope(self) -> pd.DataFrame:
        """Only the cells the classifier's measured envelope actually covers."""
        if not self.cells_ready:
            return pd.DataFrame()
        if "in_scope" not in self.cells.columns:
            return self.cells
        return self.cells[self.cells.in_scope]

    @property
    def facilities_ready(self) -> bool:
        return self.facilities is not None and len(self.facilities) > 0

    @property
    def mode(self) -> str:
        ft = self.firetype_ready
        anom = self.models_ready and self.facilities_ready

        # No bundles found at all
        if not ft and not self.models_ready and not self.facilities_ready and not self.cells_ready:
            return "NO_MODELS"

        # sklearn mismatch flag
        if self.sklearn_actual and self.sklearn_expected and self.sklearn_actual != self.sklearn_expected:
            return "DEGRADED"

        if ft and anom and self.cells_ready:
            return "FULL"
        if ft and not anom:
            return "TYPE_ONLY"
        if anom and not ft:
            return "ANOMALY_ONLY"
        if ft:
            return "TYPE_ONLY"
        return "NO_MODELS"

    @property
    def snap_m(self) -> float:
        return float((self.manifest.get("cell_lookup") or {}).get(
            "max_snap_m", config.DEFAULT_SNAP_M))

    @property
    def facility_radius_m(self) -> float:
        return float(self.manifest.get("facility_radius_m", config.DEFAULT_FACILITY_RADIUS_M))

    @property
    def anomaly_threshold(self) -> float:
        t = (self.manifest.get("thresholds") or {}).get("anomaly")
        if t is None and self.contract:
            t = (self.contract.get("anomaly") or {}).get("threshold")
        return float(t if t is not None else 0.5)

    @property
    def classifier_threshold(self) -> float:
        t = (self.manifest.get("thresholds") or {}).get("classifier")
        if t is None and self.contract:
            t = (self.contract.get("classifier") or {}).get("threshold")
        return float(t if t is not None else 0.5)

    # ---------------------------------------------------------------- lookups
    def snap_cells(self, lat: np.ndarray, lon: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        """Nearest cell index and distance in metres. index == -1 means NEW_LOCATION."""
        if self._cell_tree is None or len(lat) == 0:
            return np.full(len(lat), -1, dtype="int64"), np.full(len(lat), np.nan)
        q = np.radians(np.column_stack([lat, lon]))
        d, i = self._cell_tree.query(q, k=1)
        dist_m = d[:, 0] * EARTH_R_M
        idx = i[:, 0].astype("int64")
        idx[dist_m > self.snap_m] = -1
        return idx, dist_m

    def snap_facilities(self, lat: np.ndarray, lon: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        """Nearest facility index and distance. index == -1 means no facility in range."""
        if self._fac_tree is None or len(lat) == 0:
            return np.full(len(lat), -1, dtype="int64"), np.full(len(lat), np.nan)
        q = np.radians(np.column_stack([lat, lon]))
        d, i = self._fac_tree.query(q, k=1)
        dist_m = d[:, 0] * EARTH_R_M
        idx = i[:, 0].astype("int64")
        idx[dist_m > self.facility_radius_m] = -1
        return idx, dist_m

    def snap_cell_types(self, lat: np.ndarray, lon: np.ndarray, max_snap_m: float = 1000.0) -> tuple[np.ndarray, np.ndarray]:
        """Nearest cell_types index and distance in metres. index == -1 means > max_snap_m."""
        if self._cell_types_tree is None or len(lat) == 0:
            return np.full(len(lat), -1, dtype="int64"), np.full(len(lat), np.nan)
        q = np.radians(np.column_stack([lat, lon]))
        d, i = self._cell_types_tree.query(q, k=1)
        dist_m = d[:, 0] * EARTH_R_M
        idx = i[:, 0].astype("int64")
        idx[dist_m > max_snap_m] = -1
        return idx, dist_m

    def nearest_cell(self, lat: float, lon: float) -> pd.Series | None:
        """Find the nearest characterised cell in serving pack cells."""
        if self._cell_tree is None or self.cells is None or self.cells.empty:
            return None
        q = np.radians(np.array([[lat, lon]]))
        d, i = self._cell_tree.query(q, k=1)
        return self.cells.iloc[int(i[0, 0])]


def _apply_scope(b: Bundles) -> None:
    """Mark which cells the classifier is actually entitled to score, and rank within them.

    The pack ranks every recurring cell against every other. That ranking is not
    meaningful: 94% of the population is farmland and forest the model never trained
    on, and it scores them HIGHER than real industry. See config.CELL_SCOPE_MIN_BUILT.
    """
    c = b.cells
    thr = config.CELL_SCOPE_MIN_BUILT
    if "frac_built" not in c.columns:
        c["in_scope"] = True
        b.problems.append(LoadProblem(
            "pack", "cells.parquet has no frac_built column, so the classifier's scope cannot "
                    "be enforced. Every cell is being scored, including ones the model was "
                    "never trained on. Treat the ranking as unvalidated."))
    else:
        c["in_scope"] = c["frac_built"].fillna(0.0) >= thr

    # re-rank INSIDE the scope; the pack's own rank spans the whole population
    # float+NaN then a nullable integer cast; seeding with pd.NA would make the column
    # object dtype and silently break every numeric operation downstream
    c["industrial_rank"] = np.nan
    c["industrial_pct"] = np.nan
    ins = c.index[c["in_scope"].to_numpy()]
    if len(ins):
        sub = c.loc[ins, "industrial_score"].to_numpy()
        order = np.argsort(-sub, kind="stable")
        r = np.empty(len(sub), dtype="int64")
        r[order] = np.arange(1, len(sub) + 1)
        c.loc[ins, "industrial_rank"] = r.astype("float64")
        c.loc[ins, "industrial_pct"] = np.round(1.0 - (r - 1) / max(len(sub) - 1, 1), 5)
    c["industrial_rank"] = c["industrial_rank"].astype("Int64")
    b.cells = c
    log.info("cell scope: %d of %d cells scoreable (frac_built >= %.2f)",
             int(c["in_scope"].sum()), len(c), thr)


_BUNDLES: Bundles | None = None
_LOCK = threading.Lock()


def _load_release(b: Bundles) -> None:
    rd = config.RELEASE_DIR
    if rd is None:
        b.problems.append(LoadProblem(
            "release",
            "SANKET_RELEASE_v1 not found. Set SANKET_RELEASE_DIR, or unzip it beside this "
            "service. Without it no scoring is possible."))
        return
    b.release_dir = rd
    contract_path = rd / "contract.json"
    if not contract_path.exists():
        b.problems.append(LoadProblem("release", f"{contract_path} missing"))
        return
    b.contract = json.loads(contract_path.read_text())

    # The anomaly model is a pickle. Unpickling a scikit-learn estimator under a
    # different version is not guaranteed to reproduce the original tree internals,
    # and sklearn only emits a warning -- which is easy to miss in a server log and
    # would mean every facility verdict is quietly computed by a slightly different
    # model than the one that was measured.
    want = (b.contract.get("versions") or {}).get("scikit_learn")
    try:
        import sklearn
        have = sklearn.__version__
    except Exception:
        have = None
    b.sklearn_expected, b.sklearn_actual = want, have
    if want and have and want != have:
        b.problems.append(LoadProblem(
            "release",
            f"scikit-learn {have} is installed but anomaly/model.pkl was written by {want}. "
            f"Unpickling across versions can silently change the model. "
            f"Install the pinned version: pip install scikit-learn=={want}"))
    if str(rd) not in sys.path:
        sys.path.insert(0, str(rd))
    try:
        from sanket_infer import Sanket  # type: ignore
        b.sanket = Sanket(str(rd))
        log.info("models loaded: %s", b.sanket)
    except Exception as exc:  # noqa: BLE001
        b.problems.append(LoadProblem(
            "release",
            f"sanket_infer failed to load ({exc}). The anomaly model is a pickle tied to the "
            f"scikit-learn version that wrote it — check README.md in the release for the pin."))


def _load_pack(b: Bundles) -> None:
    pd_ = config.PACK_DIR
    if pd_ is None:
        b.problems.append(LoadProblem(
            "pack",
            "SANKET_SERVING_PACK_v1 not found. Run notebook 27 in Colab, download the zip and "
            "unzip it beside this service. Until then live detections cannot be matched to "
            "facilities or cells, and the service reports NO_PACK."))
        return
    b.pack_dir = pd_
    man = pd_ / "manifest.json"
    if man.exists():
        b.manifest = json.loads(man.read_text())
    else:
        b.problems.append(LoadProblem("pack", "manifest.json missing from the pack"))

    from sklearn.neighbors import BallTree

    for name, attr in (("cells.parquet", "cells"),
                       ("facilities.parquet", "facilities"),
                       ("facility_cells.parquet", "facility_cells")):
        p = pd_ / name
        if not p.exists():
            b.problems.append(LoadProblem("pack", f"{name} missing"))
            continue
        try:
            setattr(b, attr, pd.read_parquet(p))
        except Exception as exc:  # noqa: BLE001
            b.problems.append(LoadProblem("pack", f"{name} unreadable: {exc}"))

    if b.cells is not None and {"lat", "lon"} <= set(b.cells.columns):
        b.cells = b.cells.reset_index(drop=True)
        _apply_scope(b)
        b._cell_tree = BallTree(
            np.radians(b.cells[["lat", "lon"]].to_numpy()), metric="haversine")
        log.info("cells indexed: %d", len(b.cells))

    if b.facilities is not None and {"lat", "lon"} <= set(b.facilities.columns):
        b.facilities = b.facilities.reset_index(drop=True)
        ok = b.facilities[["lat", "lon"]].notna().all(axis=1)
        if not ok.all():
            n = int((~ok).sum())
            b.facilities = b.facilities[ok].reset_index(drop=True)
            b.problems.append(LoadProblem(
                "pack", f"{n} facilities dropped: no coordinates in the registry"))
        b._fac_tree = BallTree(
            np.radians(b.facilities[["lat", "lon"]].to_numpy()), metric="haversine")
        log.info("facilities indexed: %d (%d servable)", len(b.facilities),
                 int(b.facilities.get("servable", pd.Series(dtype=bool)).sum()))
        try:
            from . import db
            db.init_db()
            db.seed_facilities_from_pack(b.facilities)
        except Exception as exc:
            log.warning("PostgreSQL facilities auto-seed skipped: %s", exc)



def _load_firetype(b: Bundles) -> None:
    fd = config.FIRETYPE_DIR
    if fd is None:
        b.problems.append(LoadProblem(
            "firetype",
            "SANKET_FIRETYPE_v1 not found. Set SANKET_FIRETYPE_DIR, or unzip it beside this "
            "service."))
        return
    b.firetype_dir = fd
    contract_path = fd / "contract.json"
    if contract_path.exists():
        try:
            b.firetype_contract = json.loads(contract_path.read_text())
        except Exception as exc:
            b.problems.append(LoadProblem("firetype", f"contract.json unreadable: {exc}"))
    else:
        b.problems.append(LoadProblem("firetype", f"{contract_path} missing"))

    ct_path = fd / "cell_types.parquet"
    if ct_path.exists():
        try:
            from sklearn.neighbors import BallTree
            df = pd.read_parquet(ct_path).reset_index(drop=True)
            b.cell_types = df
            if {"lat", "lon"} <= set(df.columns):
                b._cell_types_tree = BallTree(
                    np.radians(df[["lat", "lon"]].to_numpy()), metric="haversine")
                log.info("cell_types indexed: %d", len(df))
        except Exception as exc:
            b.problems.append(LoadProblem("firetype", f"cell_types.parquet unreadable: {exc}"))
    else:
        b.problems.append(LoadProblem("firetype", f"{ct_path} missing"))

    if str(fd) not in sys.path:
        sys.path.insert(0, str(fd))
    try:
        from sanket_firetype import FireType  # type: ignore
        b.firetype = FireType(str(fd))
        log.info("firetype loaded: %s", b.firetype)
    except Exception as exc:
        b.problems.append(LoadProblem(
            "firetype", f"sanket_firetype failed to load: {exc}"))


def load(force: bool = False) -> Bundles:
    global _BUNDLES
    with _LOCK:
        if _BUNDLES is not None and not force:
            return _BUNDLES
        b = Bundles()
        _load_release(b)
        _load_pack(b)
        _load_firetype(b)
        for p in b.problems:
            log.warning("[%s] %s", p.what, p.detail)
        log.info("serving mode: %s", b.mode)
        _BUNDLES = b
        return b


def status() -> dict:
    b = load()
    man = b.manifest
    sk_expected = b.sklearn_expected or "1.6.1"
    sk_actual = b.sklearn_actual
    sk_match = bool(sk_expected and sk_actual and sk_expected == sk_actual)
    return {
        "mode": b.mode,
        "models_ready": b.models_ready,
        "firetype_ready": b.firetype_ready,
        "cells_ready": b.cells_ready,
        "facilities_ready": b.facilities_ready,
        "release_dir": str(b.release_dir) if b.release_dir else None,
        "pack_dir": str(b.pack_dir) if b.pack_dir else None,
        "firetype_dir": str(b.firetype_dir) if b.firetype_dir else None,
        "searched_paths": config.SEARCHED_PATHS,
        "classifier_run": ((b.contract.get("classifier") or {}).get("run_id")
                           if b.contract else None),
        "anomaly_run": ((b.contract.get("anomaly") or {}).get("run_id")
                        if b.contract else None),
        "pack_generated_utc": man.get("generated_utc"),
        "baseline_cutoff": man.get("baseline_cutoff"),
        "counts": man.get("counts", {}),
        "thresholds": {"classifier": b.classifier_threshold, "anomaly": b.anomaly_threshold},
        "cell_scope": {
            "rule": f"frac_built >= {config.CELL_SCOPE_MIN_BUILT}",
            "in_scope": int(b.cells.in_scope.sum())
            if (b.cells_ready and "in_scope" in b.cells.columns) else None,
            "total": int(len(b.cells)) if b.cells_ready else None,
            "why": ("The classifier separates factory from town among built-up recurring cells. "
                    "Over the full recurring population it ranks WORSE than chance (AUC 0.33) "
                    "because rural cells score highest; inside the built-up population it "
                    "recovers to 0.67. Out-of-scope cells are shown but never scored."),
        },
        "sklearn": {"expected": sk_expected, "actual": sk_actual,
                    "match": sk_match},
        "sklearn_match": sk_match,
        "problems": [{"what": p.what, "detail": p.detail} for p in b.problems],
    }
