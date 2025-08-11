const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function fetchJSON(path) {
  const r = await fetch(`${API_URL}${path}`)
  if (!r.ok) throw new Error('Request failed')
  return r.json()
}
