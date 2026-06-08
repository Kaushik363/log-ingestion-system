import { useState } from "react"
import { LEVEL_COLORS, formatTimestamp } from "../utils/filters"

export default function LogItem({ log }) {
  const [open, setOpen] = useState(false)
  const c = LEVEL_COLORS[log.level] || LEVEL_COLORS.debug

  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        borderLeft: `4px solid ${c.border}`,
        background: c.background,
        borderRadius: "8px",
        padding: "10px 14px",
        cursor: "pointer"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
        <span style={{
          fontSize: "11px", fontWeight: 700,
          background: c.border, color: "#fff",
          padding: "2px 8px", borderRadius: "4px",
          minWidth: "48px", textAlign: "center"
        }}>
          {log.level.toUpperCase()}
        </span>

        <span style={{ fontSize: "12px", color: "#64748b", fontFamily: "monospace", flexShrink: 0 }}>
          {formatTimestamp(log.timestamp)}
        </span>

        <span style={{ fontSize: "12px", color: "#7c8cf8", fontFamily: "monospace" }}>
          {log.resourceId}
        </span>

        <span style={{ fontSize: "14px", color: c.text, flex: 1 }}>
          {log.message}
        </span>

        <span style={{ fontSize: "10px", color: "#475569" }}>{open ? "▲" : "▼"}</span>
      </div>

      {open && (
        <div style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px solid #1e2433" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "10px", marginBottom: "10px" }}>
            {[
              ["Trace ID", log.traceId],
              ["Span ID", log.spanId],
              ["Commit", log.commit],
            ].map(([label, val]) => (
              <div key={label}>
                <p style={{ fontSize: "11px", color: "#64748b", marginBottom: "2px" }}>{label}</p>
                <p style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "monospace" }}>{val}</p>
              </div>
            ))}
          </div>

          {log.metadata && Object.keys(log.metadata).length > 0 && (
            <div>
              <p style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>Metadata</p>
              <pre style={{
                background: "#0f1117", border: "1px solid #1e2433",
                borderRadius: "6px", padding: "8px",
                fontSize: "12px", color: "#94a3b8",
                overflowX: "auto", margin: 0
              }}>
                {JSON.stringify(log.metadata, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}