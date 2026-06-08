import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { LEVEL_COLORS, LOG_LEVELS } from "../utils/filters";

const levelColor = (level) => LEVEL_COLORS[level]?.border || "#6b7280";

export default function AnalyticsChart({ logs }) {
  const data = LOG_LEVELS.map(level => {
    const count = logs.filter(l => l.level === level).length
    return { level: level.toUpperCase(), count, color: levelColor(level) }
  })

  return (
    <div style={{
      background: "#161b27",
      border: "1px solid #1e2433",
      borderRadius: "12px",
      padding: "20px"
    }}>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "14px" }}>
        Log Distribution — {logs.length} total
      </p>

      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={data}>
              <XAxis dataKey="level" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: "#1e2433", border: "none", borderRadius: "6px", color: "#e2e8f0" }}
                cursor={false}
              />
              <Bar dataKey="count" radius={[3, 3, 0, 0]}>
                {data.map(entry => (
                  <Cell key={entry.level} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {data.map(({ level, count, color }) => (
            <div key={level} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: color, display: "inline-block" }} />
              <span style={{ fontSize: "12px", color: "#64748b", width: "52px" }}>{level}</span>
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}