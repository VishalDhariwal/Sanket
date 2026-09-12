"""Configuration and path resolution for the SANKET service.

Everything the service needs lives in two downloaded bundles:

  SANKET_RELEASE_v1/      the frozen models + feature contract (notebook 26)
  SANKET_SERVING_PACK_v1/ scored cells + facility baselines  (notebook 27)

Neither is committed to the repo. Point at them with SANKET_RELEASE_DIR and
SANKET_PACK_DIR, or drop them next to this service and the defaults will find them.
"""
from __future__ import annotations

import os
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
SERVICE_DIR = HERE.parent
REPO_ROOT = SERVICE_DIR.parent


def _load_dotenv() -> None:
    """Read .env without taking a dependency on python-dotenv.

    Values already in the real environment win, so `FIRMS_MAP_KEY=... uvicorn ...`
    still overrides the file. Malformed lines are skipped rather than fatal.
    """
    for candidate in (SERVICE_DIR / ".env", REPO_ROOT / ".env"):
        if not candidate.exists():
            continue
        for raw in candidate.read_text().splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, _, val = line.partition("=")
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key and key not in os.environ:
                os.environ[key] = val


_load_dotenv()


def _first_existing(*candidates: pathlib.Path) -> pathlib.Path | None:
    for c in candidates:
        if c and c.exists():
            return c
    return None


def _candidate_paths(env_var: str, dir_name: str) -> list[pathlib.Path]:
    paths = []
    if os.environ.get(env_var):
        paths.append(pathlib.Path(os.environ[env_var]))
    paths.extend([
        SERVICE_DIR / dir_name,
        REPO_ROOT / dir_name,
        SERVICE_DIR / "artifacts" / dir_name,
    ])
    return paths


RELEASE_CANDIDATES = _candidate_paths("SANKET_RELEASE_DIR", "SANKET_RELEASE_v1")
PACK_CANDIDATES = _candidate_paths("SANKET_PACK_DIR", "SANKET_SERVING_PACK_v1")
FIRETYPE_CANDIDATES = _candidate_paths("SANKET_FIRETYPE_DIR", "SANKET_FIRETYPE_v1")

SEARCHED_PATHS = {
    "release": [str(p) for p in RELEASE_CANDIDATES],
    "pack": [str(p) for p in PACK_CANDIDATES],
    "firetype": [str(p) for p in FIRETYPE_CANDIDATES],
}

RELEASE_DIR = _first_existing(*RELEASE_CANDIDATES)
PACK_DIR = _first_existing(*PACK_CANDIDATES)
FIRETYPE_DIR = _first_existing(*FIRETYPE_CANDIDATES)

# NASA FIRMS. The key is free from https://firms.modaps.eosdis.nasa.gov/api/map_key/
FIRMS_MAP_KEY = (
    os.environ.get("FIRMS_MAP_KEY")
    or os.environ.get("NASA_FIRMS_MAP_KEY")
    or ""
)
FAST2SMS_API_KEY = (
    os.environ.get("FAST2SMS_API_KEY")
    or "VNquPHwGesn54EYe62m5iFppgmOAqUIbmzH6DiluTLbZGgdJB2iglyE9jWlF"
)
FIRMS_SOURCES = [
    s.strip() for s in os.environ.get(
        "FIRMS_SOURCES",
        "VIIRS_NOAA20_NRT,VIIRS_SNPP_NRT,VIIRS_NOAA21_NRT,MODIS_NRT",
    ).split(",") if s.strip()
]
# India, generous bounding box: west,south,east,north
FIRMS_BBOX = os.environ.get("FIRMS_BBOX", "68,6,98,38")
FIRMS_DAYS = int(os.environ.get("FIRMS_DAYS", "2"))
FIRMS_TIMEOUT_S = float(os.environ.get("FIRMS_TIMEOUT_S", "30"))

# How long a fetched feed is considered current, in seconds. FIRMS NRT updates
# roughly every 3 hours, so polling harder than this buys nothing.
POLL_TTL_S = int(os.environ.get("SANKET_POLL_TTL_S", "1800"))
POLL_ON_STARTUP = os.environ.get("SANKET_POLL_ON_STARTUP", "1") != "0"

# A detection further than this from any known cell centroid has no history and
# cannot be classified. The manifest carries the authoritative value; this is the
# fallback when the pack is absent.
# The classifier was trained to separate factory from town among BUILT-UP recurring
# cells. Handing it farmland or forest is out-of-domain, and it inverts: measured over
# all 17,447 serving cells the ranking scores at AUC 0.33 (worse than chance, because
# distant rural cells score HIGHEST), while restricted to built-up cells it recovers to
# 0.67 -- in line with the validated 0.7384. Cells below this fraction are shown for
# their history and never scored. 0.10 is the peak of the sweep and sits inside the
# BUILT_THRESHOLDS family notebook 18 used to define the training negatives.
CELL_SCOPE_MIN_BUILT = float(os.environ.get("SANKET_CELL_SCOPE_MIN_BUILT", "0.10"))

DEFAULT_SNAP_M = 1000.0
DEFAULT_FACILITY_RADIUS_M = 750.0

CORS_ORIGINS = [
    o.strip() for o in os.environ.get(
        "SANKET_CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",") if o.strip()
]

# PostgreSQL / Supabase Database Configuration
DATABASE_URL = (
    os.environ.get("DATABASE_URL")
    or os.environ.get("SUPABASE_DB_URL")
    or os.environ.get("SUPABASE_URL_POSTGRES")
    or "postgresql://vishaldhariwal@localhost:5432/sanket_db"
)


