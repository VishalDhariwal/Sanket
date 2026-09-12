#!/usr/bin/env python3
"""SANKET Supabase Migration & Facility Seeding Utility.

Usage:
    python backend/seed_supabase.py
    or:
    DATABASE_URL="postgresql://postgres.[ref]:[pass]@aws-0-[region].pooler.supabase.com:6543/postgres" python backend/seed_supabase.py
"""
import os
import sys
from pathlib import Path

# Add backend directory to sys.path
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from sanket import config, db, pack


def main():
    print("=" * 65)
    print("SANKET — Supabase PostgreSQL Initialization & Seeding")
    print("=" * 65)

    db_url = config.DATABASE_URL
    masked_url = db_url
    if "@" in masked_url and ":" in masked_url:
        prefix, _, rest = masked_url.partition("@")
        scheme, _, creds = prefix.partition("://")
        user, _, _ = creds.partition(":")
        masked_url = f"{scheme}://{user}:****@{rest}"

    print(f"Target Database: {masked_url}")

    # 1. Test Pool Connection
    pool = db.get_pool()
    if not pool:
        print("\n❌ Failed to establish connection to PostgreSQL / Supabase.")
        print("Please check your DATABASE_URL or SUPABASE_DB_URL in your .env file or environment.")
        sys.exit(1)

    print("✅ Connection pool established successfully.")

    # 2. Initialize Tables & Indexes
    print("\n[1/3] Initializing schema (tables, constraints, indexes)...")
    ok = db.init_db()
    if ok:
        print("✅ Schema initialized successfully.")
    else:
        print("⚠️ Warning: Schema initialization returned False. Proceeding with caution...")

    # 3. Load Model Serving Pack
    print("\n[2/3] Loading serving pack facilities...")
    b = pack.load()
    if b.facilities is None or b.facilities.empty:
        print("❌ Facilities table could not be loaded from serving pack.")
        sys.exit(1)

    total_pack_facilities = len(b.facilities)
    print(f"Found {total_pack_facilities} facilities in serving pack.")

    # 4. Seed Facilities Table
    print("\n[3/3] Seeding facilities table in Supabase...")
    seeded_count = db.seed_facilities_from_pack(b.facilities)
    print(f"✅ Facilities seeded: {seeded_count} records active in database.")

    # 5. Report Database Summary
    stats = db.get_db_stats()
    print("\n" + "=" * 65)
    print("Database Status Summary:")
    print("=" * 65)
    for k, v in stats.items():
        print(f"  • {k:20}: {v}")
    print("=" * 65)
    print("🎉 Supabase setup & verification completed successfully!")


if __name__ == "__main__":
    main()
