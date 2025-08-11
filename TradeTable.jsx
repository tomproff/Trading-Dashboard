export default function TradeTable({ trades = [] }) {
  return (
    <div className="overflow-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left sticky top-0 bg-gray-100">
            <th className="p-2">Time</th>
            <th className="p-2">Pair</th>
            <th className="p-2">Side</th>
            <th className="p-2">Qty</th>
            <th className="p-2">Price</th>
            <th className="p-2">PnL</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t, i) => (
            <tr key={i} className="border-t">
              <td className="p-2">{t.timestamp}</td>
              <td className="p-2">{t.pair}</td>
              <td className="p-2 capitalize">{t.side}</td>
              <td className="p-2">{t.qty}</td>
              <td className="p-2">{t.price}</td>
              <td className="p-2">{t.pnl}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
