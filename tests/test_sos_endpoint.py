#!/usr/bin/env python3
"""Integration tests for SANKET Emergency Fire SOS SMS Alert (Fast2SMS Gateway)."""
import unittest
import sys
import os
from pathlib import Path

# Add backend to sys.path
BACKEND_DIR = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(BACKEND_DIR))

from fastapi.testclient import TestClient
from sanket.api import app


class FireSOSTestCase(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_sos_simulation_endpoint_v3(self):
        """Verify /api/v3/sos/send-alert with simulated dispatch."""
        resp = self.client.post("/api/v3/sos/send-alert", json={
            "numbers": ["9978675567", "8349090726"],
            "location": "Unit 4 Boiler Room, Bokaro Steel Plant",
            "simulate": True
        })
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertTrue(data.get("success"))
        self.assertTrue(data.get("simulated"))
        self.assertEqual(len(data.get("contacts")), 2)
        self.assertIn("GOVT SAFETY ALERT", data.get("text"))

    def test_sos_legacy_alias_endpoint(self):
        """Verify /api/send-fire-sos route compatibility."""
        resp = self.client.post("/api/send-fire-sos", json={
            "numbers": ["9978675567"],
            "location": "Building B, Floor 2",
            "simulate": True
        })
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertTrue(data.get("success"))
        self.assertIn("9978675567", data.get("contacts"))


if __name__ == "__main__":
    unittest.main()
