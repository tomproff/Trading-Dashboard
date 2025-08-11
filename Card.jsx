export default function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      {title && <h3 className="text-sm font-semibold mb-2">{title}</h3>}
      {children}
    </div>
  )
}
