from pydantic import BaseModel
from typing import List, Optional

class Trade(BaseModel):
    timestamp: str
    pair: str
    side: str
    qty: float
    price: float
    pnl: float

class Metrics(BaseModel):
    total_trades: int
    win_rate: float
    net_pnl: float
    avg_r: float
