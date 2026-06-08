import { useRef, useEffect } from "react"
import { LOG_LEVELS } from "../utils/filters"

export default function FilterBar({ filters, setField, onSearch, onClear, loading }) {
  const timer = useRef(null)

  const handleMsgChange = (e) => {
    setField("message", e.target.value)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => onSearch(), 500)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleDateChange = (dateField, timeField, defaultTime, val) => {
    setField(dateField, val)
    const time = filters[timeField] || defaultTime
    if (val) setField(dateField === "date_start" ? "timestamp_start" : "timestamp_end", `${val}T${time}`)
    else setField(dateField === "date_start" ? "timestamp_start" : "timestamp_end", "")
  }

  const handleTimeChange = (timeField, dateField, defaultTime, val) => {
    setField(timeField, val)
    const date = filters[dateField]
    if (date) {
      const time = val || defaultTime
      setField(timeField === "time_start" ? "timestamp_start" : "timestamp_end", `${date}T${time}`)
    }
  }

  const inp = {
    background: "#0f1117",
    border: "1px solid #1e2433",
    borderRadius: "8px",
    padding: "8px 12px",
    color: "#e2e8f0",
    fontSize: "14px",
    outline: "none",
    width: "100%"
  }

  const label = (text) => (
    <p style={{ fontSize: "11px", color: "#64748b", marginBottom: "6px", textTransform: "uppercase" }}>{text}</p>
  )

  return (
    <div style={{ background: "#161b27", border: "1px solid #1e2433", borderRadius: "12px", padding: "20px" }}>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "16px" }}>
        <div style={{ flex: 2, minWidth: "150px" }}>
          {label("Search")}
          <input style={inp} placeholder="search logs..." value={filters.message} onChange={handleMsgChange} />
        </div>

        <div style={{ flex: 1, minWidth: "130px" }}>
          {label("Level")}
          <select style={{ ...inp, cursor: "pointer" }} value={filters.level} onChange={e => setField("level", e.target.value)}>
            <option value="">All</option>
            {LOG_LEVELS.map(l => <option key={l} value={l}>{l.toUpperCase()}</option>)}
          </select>
        </div>

        <div style={{ flex: 1, minWidth: "150px" }}>
          {label("Resource ID")}
          <input style={inp} placeholder="e.g. server-1234" value={filters.resourceId} onChange={e => setField("resourceId", e.target.value)} />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "16px" }}>
        <div style={{ flex: 1, minWidth: "140px" }}>
          {label("From Date")}
          <input
            type="date" style={inp}
            min="2000-01-01" max="2099-12-31"
            value={filters.date_start || ""}
            onChange={e => handleDateChange("date_start", "time_start", "00:00:00", e.target.value)}
          />
        </div>

        <div style={{ flex: 1, minWidth: "120px" }}>
          {label("From Time")}
          <input
            type="time" step="1" style={inp}
            value={filters.time_start || ""}
            onChange={e => handleTimeChange("time_start", "date_start", "00:00:00", e.target.value)}
          />
        </div>

        <div style={{ flex: 1, minWidth: "140px" }}>
          {label("To Date")}
          <input
            type="date" style={inp}
            min="2000-01-01" max="2099-12-31"
            value={filters.date_end || ""}
            onChange={e => handleDateChange("date_end", "time_end", "23:59:59", e.target.value)}
          />
        </div>

        <div style={{ flex: 1, minWidth: "120px" }}>
          {label("To Time")}
          <input
            type="time" step="1" style={inp}
            value={filters.time_end || ""}
            onChange={e => handleTimeChange("time_end", "date_end", "23:59:59", e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={onSearch} disabled={loading} style={{ padding: "8px 20px", background: "#7c8cf8", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>
          {loading ? "Loading..." : "Search"}
        </button>
        <button onClick={onClear} disabled={loading} style={{ padding: "8px 20px", background: "#1e2433", color: "#94a3b8", border: "none", borderRadius: "8px", fontSize: "14px", cursor: "pointer" }}>
          Clear
        </button>
      </div>
    </div>
  )
}