import pandas as pd
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parents[2] / "data" / "sample_trades.csv"

def load_trades():
    if DATA_PATH.exists():
        df = pd.read_csv(DATA_PATH)
        return df
    return pd.DataFrame(columns=['timestamp', 'pair', 'side', 'qty', 'price', 'pnl'])

def compute_metrics(df: 'pd.DataFrame'):
    if df.empty:
        return {
            'total_trades': 0,
            'win_rate': 0.0,
            'net_pnl': 0.0,
            'avg_r': 0.0,
        }
    total = len(df)
    wins = (df['pnl'] > 0).sum()
    win_rate = float(wins) / total
    net_pnl = float(df['pnl'].sum())
    avg_r = float(df['pnl'].mean()) / 100.0  # placeholder: treat 100 as 1R
    return {
        'total_trades': int(total),
        'win_rate': win_rate,
        'net_pnl': net_pnl,
        'avg_r': avg_r,
    }
