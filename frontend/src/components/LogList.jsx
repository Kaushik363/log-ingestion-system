import LogItem from "./LogItem"

export default function LogList({ logs, loading, error }) {

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "60px 0" }}>
        <div style={{
          width: "28px", height: "28px",
          border: "3px solid #1e2433",
          borderTop: "3px solid #7c8cf8",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
          margin: "0 auto 12px"
        }} />
        <p style={{ color: "#64748b", fontSize: "14px" }}>fetching logs...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "60px 0" }}>
        <p style={{ color: "#ef4444", fontSize: "14px" }}>⚠ {error}</p>
      </div>
    )
  }

  if (!logs.length) {
    return (
      <div style={{ textAlign: "center", padding: "60px 0" }}>
        <p style={{ color: "#64748b", fontSize: "14px" }}>no logs found. try different filters.</p>
      </div>
    )
  }

  return (
    <div>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "12px" }}>
        {logs.length} {logs.length === 1 ? "result" : "results"}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {logs.map(log => <LogItem key={log.id} log={log} />)}
      </div>
    </div>
  )
}