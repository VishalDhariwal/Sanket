#!/usr/bin/env bash
# SANKET Working Launcher
# Starts both Backend (FastAPI on :8000) and Frontend (Next.js on :3000)

set -e

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "============================================================"
echo "  SANKET: Satellite Fire Intelligence System"
echo "  Starting Production Backend (:8000) & Frontend (:3000)"
echo "============================================================"

# Start FastAPI Backend in background
echo "Starting Backend (FastAPI)..."
cd "$DIR/backend"
python3 -m uvicorn server:app --port 8000 --reload &
BACKEND_PID=$!

# Start Next.js Frontend
echo "Starting Frontend (Next.js)..."
cd "$DIR/frontend"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "Services running:"
echo "  Backend API:   http://localhost:8000"
echo "  API Docs:      http://localhost:8000/docs"
echo "  Web GIS Map:   http://localhost:3000/intelligence"
echo ""
echo "Press Ctrl+C to stop both servers."

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true; exit 0" INT TERM
wait
