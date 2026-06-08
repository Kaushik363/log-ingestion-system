import { useEffect, useRef } from "react"
import { io } from "socket.io-client"

export const useSocket = (onNewLog) => {
  const onNewLogRef = useRef(onNewLog)

  useEffect(() => {
    onNewLogRef.current = onNewLog
  }, [onNewLog])

  useEffect(() => {
    const socket = io(import.meta.env.VITE_API_URL || "http://localhost:3000", {
        transports: ["websocket"]
    })

    socket.on("connect", () => console.log("Socket connected:", socket.id))

    socket.on("new_log", (log) => {
      onNewLogRef.current(log)
    })
    socket.on("disconnect", () => console.log("Socket disconnected"))
    return () => socket.disconnect()
  }, [])
}