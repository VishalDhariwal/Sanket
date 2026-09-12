# SANKET: Satellite Fire Intelligence System

A production-ready geospatial intelligence system for real-time fire detection, dual machine learning classification, and emergency response coordination.

---

## 📁 Repository Structure

```
Sanket_working/
├── backend/                       # Production FastAPI Backend
│   ├── server.py                  # API Entrypoint
│   ├── requirements.txt           # Python dependencies
│   ├── Dockerfile                 # Backend container configuration
│   ├── .env                       # FIRMS API Key & Environment Configuration
│   ├── sanket/                    # Core modules (API, scoring, DB, FIRMS ingest, config)
│   └── artifacts/                 # Cache and authentic FIRMS telemetry
├── frontend/                      # Production Next.js 15 Frontend
│   ├── package.json               # Node dependencies
│   ├── next.config.ts             # Next.js configuration
│   ├── tsconfig.json              # TypeScript configuration
│   ├── Dockerfile                 # Frontend container configuration
│   ├── public/                    # Static assets (emblem logo, textures, audio)
│   └── src/                       # Unified frontend source
│       ├── app/                   # Next.js App Router (/, /intelligence, /about, etc.)
│       ├── components/            # 3D Earth, HUD telemetry, UI components
│       └── thermos/               # GIS map, inspector drawer, AI service layer
├── SANKET_FIRETYPE_v1/            # XGBoost Stage 1 & 2 models, cell_types.parquet
├── SANKET_RELEASE_v1/             # I02 classifier + M01 anomaly detector
├── SANKET_SERVING_PACK_v1/        # 17,447 grid cells (land cover) + 2,583 facilities
├── tests/                         # 9-test specification acceptance suite
├── docker-compose.yml             # 1-command Docker deployment
├── start_all.sh                   # 1-click local launch script
└── .env                           # NASA FIRMS API configuration
```

---

## 🚀 Running Locally

### Option 1: One-Click Startup Script
```bash
./start_all.sh
```
This starts both the FastAPI backend on `:8000` and the Next.js frontend on `:3000`.

### Option 2: Running Services Separately

#### 1. Backend (FastAPI on port 8000)
```bash
cd backend
python3 -m uvicorn server:app --port 8000 --reload
```
* **API Root:** http://localhost:8000
* **Interactive Docs:** http://localhost:8000/docs
* **Live Ingest & Dual ML:** http://localhost:8000/api/v3/live
* **Health Check:** http://localhost:8000/api/v3/health

#### 2. Frontend (Next.js on port 3000)
```bash
cd frontend
npm run dev
```
* **3D Earth Landing Page:** http://localhost:3000
* **Satellite Intelligence GIS:** http://localhost:3000/intelligence

---

## 🐳 Cloud & Container Deployment

### 1. Docker Compose (Single Command)
To launch both frontend and backend in isolated production containers:
```bash
docker compose up --build -d
```
Stop services:
```bash
docker compose down
```

### 2. Deploying to Cloud Providers

| Service | Platform Recommended | Deployment Instructions |
| :--- | :--- | :--- |
| **Frontend** | **Vercel** or **Netlify** | Root Directory: `frontend/`<br>Framework: `Next.js`<br>Environment Variable: `NEXT_PUBLIC_API_BASE_URL=https://your-backend-url` |
| **Backend** | **Railway**, **Render**, or **Fly.io** | Root Directory: `backend/`<br>Build Command: `pip install -r requirements.txt`<br>Start Command: `uvicorn server:app --host 0.0.0.0 --port $PORT`<br>Environment Variable: `FIRMS_MAP_KEY=your_key` |
| **Full Stack** | **AWS ECS**, **GCP Cloud Run**, or **DigitalOcean App Platform** | Deploy using `docker-compose.yml` or the individual `Dockerfile` in `backend/` and `frontend/`. |

---

## 🧪 Acceptance Test Suite

Verify that all 9 official specification acceptance tests pass:
```bash
python3 tests/test_spec_acceptance.py
```
All 9 tests will report `OK`.
