# ICD10-Clone
Ready-to-publish repository containing:
- React (Vite) frontend
- Node.js (Express) backend
- Python ML autocomplete stub (FastAPI)
- PostgreSQL DB schema
- Docker Compose for local dev
- Instructions to run and deploy

## Quick start (dev)
1. Install Docker & Docker Compose.
2. From repo root: `docker compose up --build`
3. Frontend will be at http://localhost:5173
   Backend API at http://localhost:4000
   ML service at http://localhost:8000

## Structure
- frontend/ (Vite + React)
- backend/ (Express)
- ml/ (FastAPI autocomplete stub)
- db/ (schema + sample CSV)
