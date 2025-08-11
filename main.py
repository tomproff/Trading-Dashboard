from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schemas import Trade, Metrics
from .services import load_trades, compute_metrics
import os

app = FastAPI(title="Trading Dashboard API")

origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/trades")
def get_trades():
    df = load_trades()
    return df.to_dict(orient="records")

@app.get("/metrics")
def get_metrics():
    df = load_trades()
    return compute_metrics(df)
