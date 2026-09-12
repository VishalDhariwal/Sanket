"""PostgreSQL database service for SANKET.

Provides persistent storage for:
1. `facilities`: 2,583 industrial facilities registry seeded from serving pack.
2. `thermal_detections`: All incoming NASA FIRMS thermal observations over India.
3. `anomaly_alerts`: Detected plant surges with status tracking (ACTIVE, RESOLVED).
4. `incident_reports`: User-generated emergency reviews and incident reports.
5. `geofences`: Custom user-defined spatial watch zones.
"""
from __future__ import annotations

import json
import logging
from contextlib import contextmanager
from typing import Any, Generator

import pandas as pd
import psycopg2
from psycopg2 import pool
from psycopg2.extras import DictCursor, execute_values

from . import config

log = logging.getLogger("sanket.db")

_POOL: pool.SimpleConnectionPool | None = None
_DB_INITIALIZED: bool = False


def get_pool() -> pool.SimpleConnectionPool | None:
    global _POOL
    if _POOL is None:
        try:
            dsn = config.DATABASE_URL
            # Remote Supabase and cloud Postgres require SSL
            if ("supabase.co" in dsn or "supabase.com" in dsn) and "sslmode" not in dsn:
                sep = "&" if "?" in dsn else "?"
                dsn = f"{dsn}{sep}sslmode=require"

            _POOL = pool.SimpleConnectionPool(
                minconn=1,
                maxconn=10,
                dsn=dsn
            )
            # Mask password in log output
            masked = dsn
            if "@" in masked and ":" in masked:
                prefix, _, rest = masked.partition("@")
                scheme, _, creds = prefix.partition("://")
                user, _, _ = creds.partition(":")
                masked = f"{scheme}://{user}:****@{rest}"
            log.info("PostgreSQL connection pool established: %s", masked)
        except Exception as exc:  # noqa: BLE001
            log.warning("PostgreSQL connection pool could not be initialized: %s", exc)
            _POOL = None
    return _POOL


@contextmanager
def get_db_cursor() -> Generator[Any, None, None]:
    p = get_pool()
    if p is None:
        yield None
        return
    conn = p.getconn()
    try:
        with conn.cursor(cursor_factory=DictCursor) as cur:
            yield cur
        conn.commit()
    except Exception as exc:
        conn.rollback()
        log.error("PostgreSQL query transaction failed: %s", exc)
        raise
    finally:
        p.putconn(conn)


def init_db() -> bool:
    """Initialize database tables and indexes idempotently."""
    global _DB_INITIALIZED
    p = get_pool()
    if p is None:
        return False

    ddl = """
    CREATE TABLE IF NOT EXISTS facilities (
        facility_id TEXT PRIMARY KEY,
        facility_name TEXT,
        facility_type TEXT,
        latitude DOUBLE PRECISION NOT NULL,
        longitude DOUBLE PRECISION NOT NULL,
        prior_detections INT DEFAULT 0,
        months_seen INT DEFAULT 0,
        base_frp_median REAL,
        base_frp_p99 REAL,
        servable BOOLEAN DEFAULT TRUE
    );

    CREATE TABLE IF NOT EXISTS thermal_detections (
        detection_id TEXT PRIMARY KEY,
        latitude DOUBLE PRECISION NOT NULL,
        longitude DOUBLE PRECISION NOT NULL,
        brightness REAL,
        scan REAL,
        track REAL,
        acq_date DATE NOT NULL,
        acq_time VARCHAR(10) NOT NULL,
        satellite VARCHAR(50),
        instrument VARCHAR(30),
        confidence REAL,
        version VARCHAR(20),
        bright_t31 REAL,
        frp REAL,
        daynight VARCHAR(5),
        classification VARCHAR(50),
        cell VARCHAR(30),
        facility_id TEXT REFERENCES facilities(facility_id) ON DELETE SET NULL,
        nearest_heavy_name TEXT,
        nearest_heavy_m REAL,
        frac_crop REAL,
        frac_tree REAL,
        frac_built REAL,
        inserted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS anomaly_alerts (
        alert_id VARCHAR(100) PRIMARY KEY,
        facility_id TEXT REFERENCES facilities(facility_id) ON DELETE CASCADE,
        facility_name TEXT,
        latitude DOUBLE PRECISION,
        longitude DOUBLE PRECISION,
        observed_frp REAL,
        baseline_p99 REAL,
        frp_vs_baseline REAL,
        anomaly_score REAL,
        status VARCHAR(30) DEFAULT 'ACTIVE',
        notes TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS incident_reports (
        report_id VARCHAR(100) PRIMARY KEY,
        detection_id TEXT,
        facility_id TEXT,
        title TEXT,
        classification VARCHAR(50),
        severity VARCHAR(30),
        assigned_team TEXT,
        summary TEXT,
        action_taken TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS geofences (
        fence_id VARCHAR(100) PRIMARY KEY,
        name TEXT NOT NULL,
        category VARCHAR(50),
        polygon_geojson JSONB NOT NULL,
        alert_threshold_frp REAL DEFAULT 10.0,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_detections_date ON thermal_detections (acq_date, acq_time);
    CREATE INDEX IF NOT EXISTS idx_detections_coords ON thermal_detections (latitude, longitude);
    CREATE INDEX IF NOT EXISTS idx_detections_class ON thermal_detections (classification);
    CREATE INDEX IF NOT EXISTS idx_detections_facility ON thermal_detections (facility_id);
    CREATE INDEX IF NOT EXISTS idx_alerts_status ON anomaly_alerts (status);
    """

    try:
        with get_db_cursor() as cur:
            if cur is not None:
                cur.execute(ddl)
                _DB_INITIALIZED = True
                log.info("PostgreSQL schema validated and initialized successfully.")
                return True
    except Exception as exc:
        log.error("Failed to initialize PostgreSQL schema: %s", exc)
        return False
    return False


def seed_facilities_from_pack(facilities_df: pd.DataFrame | None) -> int:
    """Seed the facilities table from serving pack if empty."""
    if facilities_df is None or facilities_df.empty:
        return 0
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return 0
            cur.execute("SELECT COUNT(*) FROM facilities;")
            row = cur.fetchone()
            if row and row[0] > 0:
                return row[0]

            rows = []
            for _, f in facilities_df.iterrows():
                rows.append((
                    str(f.get("facility_id", "")),
                    str(f.get("facility_name", "(unnamed)")),
                    str(f.get("facility_type", "industrial")),
                    float(f.get("lat", 0.0)),
                    float(f.get("lon", 0.0)),
                    int(f.get("prior_detections", 0)),
                    int(f.get("months_seen", 0)) if pd.notna(f.get("months_seen")) else 0,
                    float(f.get("base_frp_median", 0.0)) if pd.notna(f.get("base_frp_median")) else None,
                    float(f.get("base_frp_p99", 0.0)) if pd.notna(f.get("base_frp_p99")) else None,
                    bool(f.get("servable", True))
                ))

            insert_query = """
            INSERT INTO facilities (
                facility_id, facility_name, facility_type,
                latitude, longitude, prior_detections, months_seen,
                base_frp_median, base_frp_p99, servable
            ) VALUES %s ON CONFLICT (facility_id) DO NOTHING;
            """
            execute_values(cur, insert_query, rows, page_size=1000)
            log.info("Seeded %d facilities into PostgreSQL.", len(rows))
            return len(rows)
    except Exception as exc:
        log.warning("Could not seed facilities to PostgreSQL: %s", exc)
        return 0


def archive_detections(detections_df: pd.DataFrame | None) -> int:
    """Upsert new NASA satellite thermal detections into PostgreSQL."""
    if detections_df is None or detections_df.empty:
        return 0
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return 0

            rows = []
            for _, d in detections_df.iterrows():
                fac_id = None
                if "facility_id" in d and pd.notna(d["facility_id"]):
                    fac_id = str(d["facility_id"])

                det_id = str(d.get("detection_id", f"{d.get('acq_date')}_{d.get('latitude'):.3f}_{d.get('longitude'):.3f}"))
                rows.append((
                    det_id,
                    float(d.get("latitude", 0.0)),
                    float(d.get("longitude", 0.0)),
                    float(d.get("brightness", 0.0)) if pd.notna(d.get("brightness")) else None,
                    float(d.get("scan", 0.0)) if pd.notna(d.get("scan")) else None,
                    float(d.get("track", 0.0)) if pd.notna(d.get("track")) else None,
                    str(d.get("acq_date")),
                    str(d.get("acq_time")),
                    str(d.get("satellite", d.get("source", "VIIRS"))),
                    str(d.get("instrument", "")),
                    float(d.get("confidence", 0.0)) if pd.notna(d.get("confidence")) else None,
                    str(d.get("version", "")),
                    float(d.get("bright_t31", 0.0)) if pd.notna(d.get("bright_t31")) else None,
                    float(d.get("frp", 0.0)) if pd.notna(d.get("frp")) else None,
                    str(d.get("daynight", "")),
                    str(d.get("classification", d.get("predicted_class", "UNKNOWN"))),
                    str(d.get("cell", "")) if pd.notna(d.get("cell")) else None,
                    fac_id,
                    str(d.get("nearest_heavy_name", "")) if pd.notna(d.get("nearest_heavy_name")) else None,
                    float(d.get("nearest_heavy_m", 0.0)) if pd.notna(d.get("nearest_heavy_m")) else None,
                    float(d.get("frac_crop", 0.0)) if pd.notna(d.get("frac_crop")) else None,
                    float(d.get("frac_tree", 0.0)) if pd.notna(d.get("frac_tree")) else None,
                    float(d.get("frac_built", 0.0)) if pd.notna(d.get("frac_built")) else None,
                ))

            query = """
            INSERT INTO thermal_detections (
                detection_id, latitude, longitude, brightness, scan, track,
                acq_date, acq_time, satellite, instrument, confidence, version,
                bright_t31, frp, daynight, classification, cell, facility_id,
                nearest_heavy_name, nearest_heavy_m, frac_crop, frac_tree, frac_built
            ) VALUES %s
            ON CONFLICT (detection_id) DO UPDATE SET
                classification = EXCLUDED.classification,
                confidence = EXCLUDED.confidence,
                frp = EXCLUDED.frp;
            """
            execute_values(cur, query, rows, page_size=1000)
            return len(rows)
    except Exception as exc:
        log.warning("Could not archive detections to PostgreSQL: %s", exc)
        return 0


def save_alerts(alerts_list: list[dict[str, Any]]) -> int:
    """Upsert industrial anomaly alerts into PostgreSQL."""
    if not alerts_list:
        return 0
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return 0
            rows = []
            for a in alerts_list:
                rows.append((
                    str(a.get("alert_id")),
                    str(a.get("facility_id", "")),
                    str(a.get("facility_name", "")),
                    float(a.get("lat", 0.0)),
                    float(a.get("lon", 0.0)),
                    float(a.get("frp_mean", a.get("frp_max", 0.0))),
                    float(a.get("base_frp_median", a.get("baseline_p99", 0.0))),
                    float(a.get("frp_vs_baseline", 0.0)),
                    float(a.get("anomaly_score", 0.0)),
                    str(a.get("status", "ACTIVE")),
                    str(a.get("notes", ""))
                ))
            query = """
            INSERT INTO anomaly_alerts (
                alert_id, facility_id, facility_name, latitude, longitude,
                observed_frp, baseline_p99, frp_vs_baseline, anomaly_score, status, notes
            ) VALUES %s
            ON CONFLICT (alert_id) DO UPDATE SET
                observed_frp = EXCLUDED.observed_frp,
                frp_vs_baseline = EXCLUDED.frp_vs_baseline,
                anomaly_score = EXCLUDED.anomaly_score,
                updated_at = NOW();
            """
            execute_values(cur, query, rows, page_size=500)
            return len(rows)
    except Exception as exc:
        log.warning("Could not save alerts to PostgreSQL: %s", exc)
        return 0


def create_incident_report(report: dict[str, Any]) -> dict[str, Any] | None:
    """Insert a user incident report into PostgreSQL."""
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return None
            report_id = report.get("report_id") or f"IR-{pd.Timestamp.now().strftime('%Y%m%d%H%M%S')}"
            cur.execute("""
                INSERT INTO incident_reports (
                    report_id, detection_id, facility_id, title, classification,
                    severity, assigned_team, summary, action_taken
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                RETURNING report_id, created_at;
            """, (
                report_id,
                report.get("detection_id"),
                report.get("facility_id"),
                report.get("title", "Thermal Incident Investigation"),
                report.get("classification", "INDUSTRIAL_ANOMALY"),
                report.get("severity", "High"),
                report.get("assigned_team", "State Pollution Control Board"),
                report.get("summary", ""),
                report.get("action_taken", "")
            ))
            res = cur.fetchone()
            if res:
                return {**report, "report_id": res["report_id"], "created_at": res["created_at"].isoformat()}
    except Exception as exc:
        log.error("Failed to create incident report in PostgreSQL: %s", exc)
    return None


def get_incident_reports(limit: int = 50) -> list[dict[str, Any]]:
    """Retrieve recent incident reports from PostgreSQL."""
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return []
            cur.execute("""
                SELECT report_id, detection_id, facility_id, title, classification,
                       severity, assigned_team, summary, action_taken, created_at
                FROM incident_reports
                ORDER BY created_at DESC
                LIMIT %s;
            """, (limit,))
            rows = cur.fetchall()
            return [dict(r) for r in rows]
    except Exception as exc:
        log.warning("Could not fetch incident reports from PostgreSQL: %s", exc)
        return []


def create_geofence(geofence: dict[str, Any]) -> dict[str, Any] | None:
    """Insert a custom user geofence into PostgreSQL."""
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return None
            fence_id = geofence.get("fence_id") or f"GF-{pd.Timestamp.now().strftime('%Y%m%d%H%M%S')}"
            cur.execute("""
                INSERT INTO geofences (
                    fence_id, name, category, polygon_geojson, alert_threshold_frp, is_active
                ) VALUES (%s, %s, %s, %s, %s, %s)
                RETURNING fence_id, created_at;
            """, (
                fence_id,
                geofence.get("name", "Custom Geo-Fence"),
                geofence.get("category", "INDUSTRIAL_PARK"),
                json.dumps(geofence.get("polygon_geojson", {})),
                float(geofence.get("alert_threshold_frp", 10.0)),
                bool(geofence.get("is_active", True))
            ))
            res = cur.fetchone()
            if res:
                return {**geofence, "fence_id": res["fence_id"], "created_at": res["created_at"].isoformat()}
    except Exception as exc:
        log.error("Failed to create geofence in PostgreSQL: %s", exc)
    return None


def get_geofences() -> list[dict[str, Any]]:
    """Retrieve all active geofences from PostgreSQL."""
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return []
            cur.execute("""
                SELECT fence_id, name, category, polygon_geojson, alert_threshold_frp, is_active, created_at
                FROM geofences
                WHERE is_active = TRUE
                ORDER BY created_at DESC;
            """)
            rows = cur.fetchall()
            return [dict(r) for r in rows]
    except Exception as exc:
        log.warning("Could not fetch geofences from PostgreSQL: %s", exc)
        return []


def get_db_stats() -> dict[str, Any]:
    """Return table row counts and health status from PostgreSQL."""
    p = get_pool()
    if p is None:
        return {"connected": False, "reason": "Connection pool unavailable"}
    try:
        with get_db_cursor() as cur:
            if cur is None:
                return {"connected": False}
            cur.execute("""
                SELECT
                    (SELECT COUNT(*) FROM facilities) AS facilities_count,
                    (SELECT COUNT(*) FROM thermal_detections) AS detections_count,
                    (SELECT COUNT(*) FROM anomaly_alerts) AS alerts_count,
                    (SELECT COUNT(*) FROM incident_reports) AS reports_count,
                    (SELECT COUNT(*) FROM geofences) AS geofences_count;
            """)
            res = cur.fetchone()
            if res:
                return {
                    "connected": True,
                    "database": "sanket_db",
                    "facilities": res["facilities_count"],
                    "detections": res["detections_count"],
                    "alerts": res["alerts_count"],
                    "incident_reports": res["reports_count"],
                    "geofences": res["geofences_count"]
                }
    except Exception as exc:
        return {"connected": False, "error": str(exc)}
    return {"connected": False}
