export const LEVEL_COLORS = {
  error: {
    border: "#ef4444",
    background: "#1a0a0a",
    text: "#fca5a5"
  },
  warn: {
    border: "#f59e0b",
    background: "#1a1400",
    text: "#fcd34d"
  },
  info: {
    border: "#3b82f6",
    background: "#0a0f1a",
    text: "#93c5fd"
  },
  debug: {
    border: "#6b7280",
    background: "#111318",
    text: "#9ca3af"
  }
}

export const LOG_LEVELS = ["error", "warn", "info", "debug"]

export const formatTimestamp = (iso) => {
  try {
    const d = new Date(iso)
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    })
  } catch {
    return iso
  }
}