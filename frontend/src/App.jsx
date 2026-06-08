import { useState, useEffect, useCallback, useRef } from "react"
import FilterBar from "./components/FilterBar"
import LogList from "./components/LogList"
import AnalyticsChart from "./components/AnalyticsChart"
import { fetchLogs } from "./services/logService"
import { useSocket } from "./hooks/useSocket"
import "./index.css"

const EMPTY_FILTERS = {
  level: "",
  message: "",
  resourceId: "",
  timestamp_start: "",
  timestamp_end: "",
  date_start: "",
  date_end: "",
  time_start: "",
  time_end: ""
}

export default function App() {
  const [logs, setLogs] = useState([])
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const filtersRef = useRef(EMPTY_FILTERS)

  const loadLogs = useCallback(async (f) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchLogs(f)
      setLogs(data)
    } catch (err) {
      setError("couldn't fetch logs. is the backend running?")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadLogs(EMPTY_FILTERS)
  }, [])

  const handleNewLog = useCallback((log) => {
    setLogs(prev => [log, ...prev])
  }, [])

  useSocket(handleNewLog)

  const setField = useCallback((field, val) => {
    setFilters(prev => {
      const updated = { ...prev, [field]: val }
      filtersRef.current = updated
      if (field !== "message") {
        loadLogs(updated)
      }
      return updated
    })
  }, [loadLogs])

  const handleSearch = useCallback(() => {
    loadLogs(filtersRef.current)
  }, [loadLogs])

  const handleClear = useCallback(() => {
    filtersRef.current = EMPTY_FILTERS
    setFilters(EMPTY_FILTERS)
    loadLogs(EMPTY_FILTERS)
  }, [loadLogs])

  return (
    <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "24px 0 20px", borderBottom: "1px solid #1e2433", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#7c8cf8" }}>LogSense</h1>
        <span style={{ fontSize: "13px", color: "#64748b" }}>Log Ingestion and Querying System</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <FilterBar
          filters={filters}
          setField={setField}
          onSearch={handleSearch}
          onClear={handleClear}
          loading={loading}
        />
        <AnalyticsChart logs={logs} />
        <LogList logs={logs} loading={loading} error={error} />
      </div>
    </div>
  )
}