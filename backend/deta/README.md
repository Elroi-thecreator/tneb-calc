Deta Micro deployment for the TANGEDCO backend

This folder contains a minimal FastAPI app suitable for deploying to Deta Micros.

Prerequisites
- Python 3.11+ recommended
- Deta CLI: pip install deta

Files
- main.py: FastAPI app with endpoints:
  - GET  /api/health
  - GET  /api/tariffs
  - POST /api/calculate  { units }
  - POST /api/solar      { units, solarCapacityKW, avgSunHours? }
- requirements.txt: Python dependencies
- tariffs.json: tariff data used by the calculator

Deploying to Deta (quick)
1. Install deta CLI and login
   pip install deta
   deta login

2. Initialize and deploy
   cd backend/deta
   deta new --python  # runs interactive, choose a project name if asked
   deta deploy

3. After deploy
   - Deta prints a public URL for your microservice (https://<project>.deta.dev)
   - Use this as your FRONTEND VITE_API_URL or directly call endpoints like:
     GET  https://<project>.deta.dev/api/health
     POST https://<project>.deta.dev/api/calculate  { "units": 420 }

Notes
- The microservice uses FastAPI + Uvicorn. Deta handles running the app.
- For production CORS origins, set the ALLOWED_ORIGIN environment variable in Deta (or in the code) to restrict origins.
- The implementation here is intentionally small to fit Deta's lightweight environment.
