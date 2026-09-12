"""Acceptance tests for SANKET Prediction System.

Strictly validates all nine acceptance tests from:
SANKET_MAIN_FINAL/docs/14_PREDICTION_SYSTEM_SPEC.md §8

Acceptance tests:
1. Cold start with no bundles -> 200 on /health, mode: NO_MODELS, searched paths listed.
2. Detection in open farmland far from any cell -> tier: TIER2_CONTEXT_RULE,
   confidence: null (not a fabricated confidence).
3. Detection at a known industrial cell -> tier: TIER1_MODEL and a cell id present in
   cell_types.parquet.
4. Unknown cell id -> 404 with a reason, never an empty object.
5. Facility with servable: false -> only INSUFFICIENT_HISTORY, never NORMAL/ANOMALOUS.
6. Two detections at one facility on one date -> one assembled event, observation_count: 2.
7. Wrong scikit-learn installed -> /health reports sklearn.match: false.
8. API fire-type output matches FireType.classify_live() called directly -- exactly.
9. National class counts sum to 11,400 and match /api/v3/types.
"""
from __future__ import annotations

import math
import os
import sys
import time
import unittest
from pathlib import Path
from unittest.mock import patch

import numpy as np
import pandas as pd
from fastapi.testclient import TestClient

# Add backend to sys.path so we can import server and sanket modules
SERVICE_DIR = Path(__file__).resolve().parent.parent / "backend"
if not SERVICE_DIR.exists():
    SERVICE_DIR = Path(__file__).resolve().parent.parent / "11_service"
if str(SERVICE_DIR) not in sys.path:
    sys.path.insert(0, str(SERVICE_DIR))

import server
from sanket import config, pack, scoring
from sanket.api import _clean


class SanketSpecAcceptanceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(server.app)
        # Ensure base bundles are loaded
        cls.bundles = pack.load(force=True)

    def tearDown(self):
        # Reset bundles back to default after tests that manipulate config/mock
        pack.load(force=True)

    # -------------------------------------------------------------------------
    # Test 1: Cold start with no bundles
    # -> 200 on /health, mode: NO_MODELS, searched paths listed.
    # -------------------------------------------------------------------------
    def test_01_cold_start_no_bundles(self):
        """Test 1: Cold start with no bundles -> 200 on /health, mode: NO_MODELS, searched paths listed."""
        with patch.object(config, "FIRETYPE_DIR", None), \
             patch.object(config, "RELEASE_DIR", None), \
             patch.object(config, "PACK_DIR", None):

            # Force reload with empty bundle pointers
            b_empty = pack.load(force=True)
            self.assertEqual(b_empty.mode, "NO_MODELS")

            # Verify GET /health returns 200 with mode: NO_MODELS
            resp = self.client.get("/health")
            self.assertEqual(resp.status_code, 200)
            data = resp.json()
            self.assertEqual(data["mode"], "NO_MODELS")
            self.assertIn("searched_paths", data)
            self.assertTrue(bool(data["searched_paths"]))

            # Also verify GET /api/v3/health returns 200 with mode: NO_MODELS
            resp_v3 = self.client.get("/api/v3/health")
            self.assertEqual(resp_v3.status_code, 200)
            data_v3 = resp_v3.json()
            self.assertEqual(data_v3["mode"], "NO_MODELS")
            self.assertTrue(bool(data_v3["searched_paths"]))

            # Verify 503 on scoring endpoint when NO_MODELS
            resp_alerts = self.client.get("/api/v3/alerts")
            self.assertEqual(resp_alerts.status_code, 503)

    # -------------------------------------------------------------------------
    # Test 2: Detection in open farmland far from any cell
    # -> tier: TIER2_CONTEXT_RULE, confidence: null (not a fabricated confidence).
    # -------------------------------------------------------------------------
    def test_02_farmland_tier2_context_rule(self):
        """Test 2: Farmland far from any cell -> tier: TIER2_CONTEXT_RULE, confidence: null."""
        b = pack.load()
        self.assertTrue(b.firetype_ready, "SANKET_FIRETYPE_v1 must be loaded")

        # Find coordinates > 1000m from any cell in cell_types.parquet
        lat_far, lon_far = 8.0, 77.0  # Remote location away from recurring cells
        q = np.radians(np.array([[lat_far, lon_far]]))
        d, _ = b._cell_types_tree.query(q, k=1)
        dist_m = float(d[0, 0] * 6371008.8)
        self.assertGreater(dist_m, 1000.0, f"Distance {dist_m}m should be > 1000m")

        # Test direct classify_live
        det = pd.DataFrame([{
            "latitude": lat_far,
            "longitude": lon_far,
            "daynight": "D",
            "acq_date": "2026-09-11",
        }])
        res = b.firetype.classify_live(det)
        self.assertEqual(res.iloc[0]["tier"], "TIER2_CONTEXT_RULE")
        self.assertTrue(math.isnan(res.iloc[0]["confidence"]))
        self.assertIsNone(res.iloc[0]["cell"])
        self.assertGreater(res.iloc[0]["snap_m"], 1000.0)

        # Test API response formatting converts NaN to null (None)
        cleaned = _clean(res.to_dict("records")[0])
        self.assertEqual(cleaned["tier"], "TIER2_CONTEXT_RULE")
        self.assertIsNone(cleaned["confidence"], "Confidence must be null, never fabricated")
        self.assertIsNone(cleaned["cell"])

    # -------------------------------------------------------------------------
    # Test 3: Detection at a known industrial cell
    # -> tier: TIER1_MODEL and a cell id present in cell_types.parquet.
    # -------------------------------------------------------------------------
    def test_03_industrial_tier1_model(self):
        """Test 3: Detection at known industrial cell -> tier: TIER1_MODEL, cell in cell_types."""
        b = pack.load()
        self.assertTrue(b.firetype_ready)
        self.assertIsNotNone(b.cell_types)

        # Pick a known industrial cell from cell_types.parquet
        ind_cells = b.cell_types[b.cell_types.fire_type == "PERSISTENT_INDUSTRIAL"]
        self.assertFalse(ind_cells.empty)
        sample = ind_cells.iloc[0]
        expected_cell = str(sample["cell"])
        lat = float(sample["lat"])
        lon = float(sample["lon"])

        # Test classify_live directly
        det = pd.DataFrame([{
            "latitude": lat,
            "longitude": lon,
            "daynight": "N",
            "acq_date": "2026-09-11",
        }])
        res = b.firetype.classify_live(det)
        row = res.iloc[0]

        self.assertEqual(row["tier"], "TIER1_MODEL")
        self.assertEqual(str(row["cell"]), expected_cell)
        self.assertIn(str(row["cell"]), b.cell_types["cell"].astype(str).to_numpy())
        self.assertEqual(row["fire_type"], "PERSISTENT_INDUSTRIAL")
        self.assertFalse(math.isnan(row["confidence"]))
        self.assertGreaterEqual(float(row["confidence"]), 0.0)
        self.assertLessEqual(float(row["snap_m"]), 1000.0)

    # -------------------------------------------------------------------------
    # Test 4: Unknown cell id
    # -> 404 with a reason, never an empty object.
    # -------------------------------------------------------------------------
    def test_04_unknown_cell_404(self):
        """Test 4: Unknown cell id -> 404 with a reason, never an empty object."""
        resp = self.client.get("/api/v3/cells/non_existent_cell_999999_xyz")
        self.assertEqual(resp.status_code, 404)
        data = resp.json()
        self.assertIn("detail", data)
        self.assertIsInstance(data["detail"], str)
        self.assertIn("not in the serving pack", data["detail"])
        self.assertNotEqual(data, {})

    # -------------------------------------------------------------------------
    # Test 5: Facility with servable: false
    # -> only INSUFFICIENT_HISTORY, never NORMAL/ANOMALOUS.
    # -------------------------------------------------------------------------
    def test_05_unservable_facility_insufficient_history(self):
        """Test 5: Facility with servable: false -> only INSUFFICIENT_HISTORY, never NORMAL/ANOMALOUS."""
        b = pack.load()
        self.assertTrue(b.facilities_ready)

        # Find unservable facility
        unservable_facs = b.facilities[b.facilities.servable == False]
        self.assertFalse(unservable_facs.empty, "There must be unservable facilities in pack")
        sample = unservable_facs.iloc[0]
        fac_id = str(sample["facility_id"])

        # Check facility endpoint
        resp = self.client.get(f"/api/v3/facilities/{fac_id}")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertFalse(data["servable"])
        self.assertEqual(data["verdict"], "INSUFFICIENT_HISTORY")
        self.assertNotIn(data["verdict"], ["NORMAL", "ANOMALOUS"])
        self.assertIn("too little history", data["why"])

        # Also test scoring logic ensures unservable is strictly INSUFFICIENT_HISTORY
        fake_ev = pd.DataFrame([{
            "facility_id": fac_id,
            "acq_date": "2026-09-11",
            "frp_mean": 999.0,  # massive excursion
            "frp_max": 999.0,
            "brightness_mean": 380.0,
            "observation_count": 10,
            "night_fraction_event": 1.0,
            "servable": False,
            "base_frp_median": 5.0,
            "base_frp_sd": 2.0,
            "base_bright_median": 310.0,
            "base_bright_sd": 10.0,
            "base_night": 0.5,
            "base_obs": 1.0,
            "base_frp_median_90d": 5.0,
            "prior_90d": 2,
            "prior_detections": 10,
        }])
        scored = scoring.score_events(fake_ev, b)
        self.assertEqual(scored.iloc[0]["status"], "INSUFFICIENT_HISTORY")
        self.assertNotIn(scored.iloc[0]["status"], ["NORMAL", "ANOMALOUS"])

    # -------------------------------------------------------------------------
    # Test 6: Two detections at one facility on one date
    # -> one assembled event, observation_count: 2.
    # -------------------------------------------------------------------------
    def test_06_assemble_events_at_same_facility_and_date(self):
        """Test 6: Two detections at one facility on one date -> 1 event, observation_count: 2."""
        b = pack.load()
        self.assertTrue(b.facilities_ready)

        fac = b.facilities.iloc[0]
        lat, lon = float(fac["lat"]), float(fac["lon"])

        det_df = pd.DataFrame([
            {
                "detection_id": "test_det_1",
                "latitude": lat,
                "longitude": lon,
                "frp": 15.0,
                "brightness": 320.0,
                "acq_date": "2026-09-11",
                "acq_datetime": "2026-09-11T04:30:00",
                "is_night": False,
                "satellite": "N20",
            },
            {
                "detection_id": "test_det_2",
                "latitude": lat,
                "longitude": lon,
                "frp": 25.0,
                "brightness": 330.0,
                "acq_date": "2026-09-11",
                "acq_datetime": "2026-09-11T18:30:00",
                "is_night": True,
                "satellite": "NOAA21",
            }
        ])

        events = scoring.assemble_events(det_df, b)
        self.assertEqual(len(events), 1, "Must assemble into exactly 1 event")
        ev = events.iloc[0]
        self.assertEqual(ev["observation_count"], 2)
        self.assertAlmostEqual(ev["frp_mean"], 20.0)
        self.assertAlmostEqual(ev["frp_max"], 25.0)
        self.assertAlmostEqual(ev["brightness_mean"], 325.0)
        self.assertEqual(set(ev["satellites"]), {"N20", "NOAA21"})

    # -------------------------------------------------------------------------
    # Test 7: Wrong scikit-learn installed
    # -> /health reports sklearn.match: false.
    # -------------------------------------------------------------------------
    def test_07_sklearn_version_mismatch(self):
        """Test 7: Wrong scikit-learn installed -> /health reports sklearn.match: false."""
        b = pack.load()
        orig_actual = b.sklearn_actual

        try:
            b.sklearn_actual = "0.99.0"
            self.assertEqual(b.mode, "DEGRADED")
            stat = pack.status()
            self.assertFalse(stat["sklearn"]["match"])

            resp = self.client.get("/api/v3/health")
            self.assertEqual(resp.status_code, 200)
            data = resp.json()
            self.assertFalse(data["sklearn"]["match"])
            self.assertEqual(data["mode"], "DEGRADED")
        finally:
            b.sklearn_actual = orig_actual
            pack.load(force=True)

    # -------------------------------------------------------------------------
    # Test 8: API fire-type output matches FireType.classify_live() directly
    # -> exactly matches.
    # -------------------------------------------------------------------------
    def test_08_api_firetype_matches_classify_live(self):
        """Test 8: API fire-type output matches FireType.classify_live() called directly -- exactly."""
        b = pack.load()
        self.assertTrue(b.firetype_ready)

        # Sample 5 distinct cells from cell_types
        sample_cells = b.cell_types.sample(5, random_state=42)
        detections = []
        for idx, row in sample_cells.reset_index().iterrows():
            detections.append({
                "detection_id": f"det_test_{idx}",
                "latitude": float(row["lat"]),
                "longitude": float(row["lon"]),
                "frp": 12.5,
                "brightness": 325.0,
                "daynight": "D",
                "is_night": False,
                "acq_date": "2026-09-11",
                "acq_time": "0830",
                "acq_datetime": "2026-09-11T08:30:00",
                "satellite": "N20",
                "source": "VIIRS_NOAA20_NRT",
            })

        det_df = pd.DataFrame(detections)

        # Call direct classify_live
        direct = b.firetype.classify_live(det_df)

        # Call live_view scoring which powers the API
        with patch.object(scoring.firms, "fetch") as mock_fetch:
            from sanket.firms import Feed
            mock_fetch.return_value = Feed(
                detections=det_df,
                fetched_at=time.time(),
                stale=False,
                note="mocked"
            )
            resp = self.client.get("/api/v3/live?format=records&force=true")
            self.assertEqual(resp.status_code, 200)
            api_data = resp.json()["detections"]

        self.assertEqual(len(api_data), len(direct))
        for i in range(len(api_data)):
            api_row = api_data[i]
            dir_row = direct.iloc[i]

            self.assertEqual(api_row["fire_type"], dir_row["fire_type"])
            self.assertEqual(api_row["tier"], dir_row["tier"])
            self.assertEqual(api_row["cell"], dir_row["cell"])
            self.assertAlmostEqual(api_row["snap_m"], float(dir_row["snap_m"]), places=1)
            if math.isnan(dir_row["confidence"]):
                self.assertIsNone(api_row["confidence"])
            else:
                self.assertAlmostEqual(api_row["confidence"], float(dir_row["confidence"]), places=4)

    # -------------------------------------------------------------------------
    # Test 9: National class counts sum to 11,400 and match /api/v3/types
    # -------------------------------------------------------------------------
    def test_09_national_class_counts_sum_11400(self):
        """Test 9: National class counts sum to 11,400 and match /api/v3/types."""
        resp = self.client.get("/api/v3/types")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()

        self.assertEqual(data["total"], 11400)
        counts = data["counts"]
        self.assertEqual(sum(counts.values()), 11400)

        expected_counts = {
            "CROP_RESIDUE": 7159,
            "SETTLEMENT_WASTE": 1261,
            "FOREST": 1233,
            "PERSISTENT_INDUSTRIAL": 1113,
            "UNCERTAIN": 634,
        }
        for k, v in expected_counts.items():
            self.assertEqual(counts.get(k), v, f"Count mismatch for {k}: {counts.get(k)} != {v}")


if __name__ == "__main__":
    unittest.main(verbosity=2)
