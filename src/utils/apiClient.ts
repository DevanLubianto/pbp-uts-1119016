const BASE_URL = "https://uts-pbp-0sipdzol.hansyulian.space/api"

export async function apiFetch(endpoint: string, options?: RequestInit) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json"
    },
    ...options
  })

  if (!res.ok) {
    const error = await res.text()
    throw new Error(error || "API Error")
  }
  return res.json()
}