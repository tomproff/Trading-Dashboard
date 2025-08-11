import { useEffect, useState } from 'react'
import Card from './components/Card'
import Metric from './components/Metric'
import TradeTable from './components/TradeTable'
import { fetchJSON } from './lib/api'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function App() {
  const [metrics, setMetrics] = useState(null)
  const [trades, setTrades] = useState([])

  useEffect(() => {
    fetchJSON('/metrics').then(setMetrics).catch(console.error)
    fetchJSON('/trades').then(setTrades).catch(console.error)
  }, [])

  const equity = (() => {
    let acc = 0
    return trades.map(t => ({ time: t.timestamp, equity: (acc += (t.pnl || 0)) }))
  })()

  return (
    <div className="p-6 max-w-6xl mx-auto flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Trading Dashboard</h1>
        <a href="http://localhost:8000/docs" className="text-sm underline">API Docs</a>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Metric label="Total Trades" value={metrics ? metrics.total_trades : '—'} />
        <Metric label="Win Rate" value={metrics ? (metrics.win_rate*100).toFixed(1)+'%' : '—'} />
        <Metric label="Net PnL" value={metrics ? metrics.net_pnl.toFixed(2) : '—'} />
        <Metric label="Avg R" value={metrics ? metrics.avg_r.toFixed(2) : '—'} />
      </div>

      <Card title="Equity Curve">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={equity}>
              <XAxis dataKey="time" hide />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="equity" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Trades">
        <TradeTable trades={trades} />
      </Card>
    </div>
  )
}
