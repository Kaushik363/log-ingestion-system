import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  timeout: 10000
})

export const fetchLogs = async (filters = {}) => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([_, v]) => v !== "")
  )

  if (params.timestamp_start) {
    params.timestamp_start = new Date(params.timestamp_start).toISOString()
  }
  if (params.timestamp_end) {
    const d = new Date(params.timestamp_end)
    d.setSeconds(59)
    params.timestamp_end = d.toISOString()
  }

  const res = await api.get("/logs", { params })
  return res.data
}

export const ingestLog = async (log) => {
  const res = await api.post("/logs", log)
  return res.data
}