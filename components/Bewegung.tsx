"use client"

// Kleine Auftritte beim Scrollen (Vorschlag „bewegung“, 15.12.2026): Elemente mit data-auftritt bekommen
// data-auftritt="da", sobald sie ins Bild kommen. Die Bewegung selbst steht in app/bewegung.css.
// Nur einmal je Element, nur mit JavaScript und nur ohne „weniger Bewegung“. Ohne das bleibt alles, wie es ist.

import { useEffect } from "react"

export default function Bewegung() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!("IntersectionObserver" in window)) return
    document.documentElement.classList.add("bewegt")
    const io = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (!e.isIntersecting) continue
          e.target.setAttribute("data-auftritt", "da")
          io.unobserve(e.target)
        }
      },
      { threshold: 0.3 },
    )
    document.querySelectorAll("[data-auftritt]").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}
