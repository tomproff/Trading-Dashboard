# Trading Dashboard (Starter Repo)

A clean starter repo for your trading dashboard with a **React (Vite + Tailwind)** frontend and a **FastAPI** backend.
It includes a simple example chart and mock endpoints so you can plug in your live data later (e.g., from MT5 bridge, TradingView webhooks, or your CSV logs).

## Stack
- **Frontend:** React + Vite + Tailwind + Recharts
- **Backend:** FastAPI (Python)
- **Data:** Put CSVs in `/data` (example included)
- **Testing:** Pytest (backend) + Vitest (frontend)

---

## Quick start

### Prereqs
- Node.js v18+
- Python 3.10+ (3.11 works)
- (Optional) Docker if you want to containerize

### 1) Backend (FastAPI)
```bash
cd backend
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Visit: http://localhost:8000/docs

### 2) Frontend (Vite + React)
```bash
cd frontend
npm install
npm run dev
```
Visit: http://localhost:5173

Set the backend URL in `frontend/.env` (see `.env.example`).

---

## Environment variables

- **Frontend**
  - `VITE_API_URL` — default `http://localhost:8000`

- **Backend**
  - `ALLOWED_ORIGINS` — comma-separated origins for CORS (default allows localhost dev)
  - Add your own secrets as needed (e.g. exchange keys) via `.env`

Copy `.env.example` to `.env` in both `frontend/` and `backend/` and adjust.

---

## Repo layout
```
trading-dashboard/
├── .gitignore
├── LICENSE
├── README.md
├── data/
│   └── sample_trades.csv
├── backend/
│   ├── .env.example
│   ├── requirements.txt
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── schemas.py
│   │   └── services.py
│   └── tests/
│       └── test_health.py
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── components/
        │   ├── Card.jsx
        │   ├── Metric.jsx
        │   └── TradeTable.jsx
        └── lib/api.js
```

---

## Git setup (optional)
```bash
git init
git add .
git commit -m "init: trading dashboard starter"
```
Push to GitHub/GitLab after creating a repo there.

## Docker (optional)
Add Dockerfiles if you want to containerize later. Keeping the starter light for now.
```

