"use client"

import { useEffect, useState } from "react"

// Laufender Timecode (25 Bilder pro Sekunde) ab dem Laden der Seite. Bei „weniger Bewegung“ steht er still.
const zwei = (n: number) => (n < 10 ? "0" : "") + n

export default function Timecode() {
  const [tc, setTc] = useState("00:00:00:00")
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTc("00:00:10:00")
      return
    }
    const start = performance.now()
    let id = 0
    const tick = (t: number) => {
      const f = Math.floor((t - start) / 40)
      const s = Math.floor(f / 25)
      setTc(`00:${zwei(Math.floor(s / 60) % 60)}:${zwei(s % 60)}:${zwei(f % 25)}`)
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])
  return <span className="tc">{tc}</span>
}
