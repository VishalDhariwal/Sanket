#!/usr/bin/env python3
"""SANKET service entry point.

    uvicorn server:app --reload --port 8000

Replaces the Phase-11 eight-class LightGBM service. That stack classified every
detection into PERSISTENT_INDUSTRIAL / CROP_RESIDUE / FOREST / ... from 51
per-pixel features. The frozen models do not make that claim and cannot produce
those labels, so the taxonomy is gone rather than faked. See sanket/scoring.py
for what replaced it and why.
"""
from sanket.api import app  # noqa: F401

if __name__ == "__main__":
    import uvicorn
    import os
    uvicorn.run("server:app", host="0.0.0.0",
                port=int(os.environ.get("PORT", "8000")), reload=False)
