const API = import.meta.env.VITE_API_URL || ''

export function getApiBase() {
  return API
}

export async function pingBackend(timeout = 5000) {
  if (!API) throw new Error('VITE_API_URL not set')
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeout)
  try {
    const res = await fetch(API + '/api/health', { signal: controller.signal })
    clearTimeout(id)
    if (!res.ok) throw new Error(`Status ${res.status}`)
    const data = await res.json()
    return { ok: true, data }
  } catch (err) {
    clearTimeout(id)
    return { ok: false, error: (err as any).message }
  }
}
