"use client"

// Das kreative Element der Startseite (Skill website-design, 14.12.2026):
// Ein Satz steht im Kreuzungspunkt des X und erscheint gleichzeitig in vier Medien.
// Oben das Video (Bauchbinde 16:9), unten die Website, links die App-Mitteilung, rechts der Social-Beitrag.
// Ohne JavaScript steht der Beispielsatz fest in allen vier Medien, die Eingabe ist dann ausgeblendet.
//
// Vorschlag „bewegung“ (15.12.2026): Der Satz wird „gesendet“. Ein Lichtpuls läuft vom Kreuzungspunkt über die
// Arme des X, danach empfängt jedes Medium den Satz auf seine Art (Bauchbinde fährt ein, Mitteilung rutscht herein,
// Beitrag und Website bauen sich neu auf). Beispielsätze tippen sich selbst ein, das Handy zeigt die echte Uhrzeit,
// der Beitrag lässt sich liken. Bei „weniger Bewegung“ (Systemeinstellung) bleibt alles ruhig.

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { anfrageLink, SATZ_EREIGNIS } from "@/lib/anfrage"

const BEISPIELE = [
  { knopf: "Öffnungszeiten", satz: "Ab Januar haben wir samstags bis 16 Uhr offen." },
  { knopf: "Wir stellen ein", satz: "Wir suchen Verstärkung: Ausbildung ab September." },
  { knopf: "Offene Tür", satz: "Tag der offenen Tür am Sonntag, 10 bis 17 Uhr." },
  { knopf: "Online", satz: "Neu bei uns: Bestellen geht jetzt auch online." },
]

const STANDARD_NAME = "Dein Betrieb"
const PULS_MS = 760
const TIPP_MS = 22
const PAUSE_MS = 650

function domain(name: string) {
  const s = name
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24)
  return (s || "dein-betrieb") + ".de"
}

function ruhig() {
  return typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function uhrzeit() {
  return new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })
}

// Wie jedes Medium den Satz empfängt: Element, Bewegung, Verzögerung nach dem Start des Pulses.
const EMPFANG: { sel: string; bild: Keyframe[]; ab: number; dauer: number }[] = [
  { sel: ".video__bauchbinde", bild: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], ab: 260, dauer: 520 },
  { sel: ".post__satz", bild: [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], ab: 340, dauer: 460 },
  { sel: ".browser__satz", bild: [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], ab: 420, dauer: 460 },
  {
    sel: ".mitteilung",
    bild: [
      { opacity: 0, transform: "translateY(-45%) scale(0.94)" },
      { opacity: 1, transform: "translateY(4%) scale(1.01)", offset: 0.7 },
      { opacity: 1, transform: "none" },
    ],
    ab: 500,
    dauer: 560,
  },
]
const RAHMEN = [".video", ".post", ".browser", ".handy"]

export default function Kreuzung({ bildVideo }: { bildVideo: string }) {
  const [name, setName] = useState(STANDARD_NAME)
  const [satz, setSatz] = useState(BEISPIELE[0].satz)
  const [puls, setPuls] = useState(0)
  const [uhr, setUhr] = useState("07:30")
  const [bereit, setBereit] = useState(false)
  const [gefaellt, setGefaellt] = useState(false)
  const [mass, setMass] = useState({ b: 0, h: 0 })
  const veraendert = useRef(false)
  const tipper = useRef<number | null>(null)
  const warte = useRef<number | null>(null)
  const kreuz = useRef<HTMLDivElement>(null)
  const id = useId()

  const n = name.trim() || STANDARD_NAME
  const s = satz.trim() || "Hier steht dein Satz."
  const initiale = n.charAt(0).toUpperCase()
  const handle = "@" + domain(n).replace(/\.de$/, "").replace(/-/g, "")

  const senden = useCallback(() => setPuls((p) => p + 1), [])

  const tippenStoppen = () => {
    if (tipper.current) window.clearInterval(tipper.current)
    tipper.current = null
  }

  const spaeterSenden = () => {
    if (warte.current) window.clearTimeout(warte.current)
    warte.current = window.setTimeout(senden, PAUSE_MS)
  }

  const tippen = (ziel: string) => {
    veraendert.current = true
    tippenStoppen()
    if (warte.current) window.clearTimeout(warte.current)
    if (ruhig()) {
      setSatz(ziel)
      senden()
      return
    }
    let i = 0
    setSatz("")
    tipper.current = window.setInterval(() => {
      i += 1
      setSatz(ziel.slice(0, i))
      if (i >= ziel.length) {
        tippenStoppen()
        senden()
      }
    }, TIPP_MS)
  }

  // Beim Laden: echte Uhrzeit aufs Handy, Like-Knopf einschalten, einmal senden, sobald das X gezeichnet ist.
  useEffect(() => {
    setUhr(uhrzeit())
    setBereit(true)
    const takt = window.setInterval(() => setUhr(uhrzeit()), 20_000)
    const start = ruhig() ? null : window.setTimeout(senden, 1100)
    return () => {
      window.clearInterval(takt)
      if (start) window.clearTimeout(start)
      tippenStoppen()
      if (warte.current) window.clearTimeout(warte.current)
    }
  }, [senden])

  // Größe des Kreuzes für den Lichtpuls (in echten Pixeln, damit der Puls überall gleich lang ist).
  useEffect(() => {
    const el = kreuz.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setMass({ b: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Senden: Puls über die vier Arme, dann empfängt jedes Medium den Satz.
  useEffect(() => {
    const el = kreuz.current
    if (!puls || !el || ruhig() || typeof el.animate !== "function") return
    el.querySelectorAll<SVGLineElement>(".puls__linie").forEach((linie) => {
      const l = Number(linie.dataset.laenge || 0)
      linie.animate(
        [
          { strokeDashoffset: 90, opacity: 0 },
          { opacity: 1, offset: 0.15 },
          { opacity: 1, offset: 0.75 },
          { strokeDashoffset: -l, opacity: 0 },
        ],
        { duration: PULS_MS, easing: "cubic-bezier(0.3, 0.6, 0.3, 1)" },
      )
    })
    for (const e of EMPFANG) {
      el.querySelector(e.sel)?.animate(e.bild, { duration: e.dauer, delay: e.ab, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" })
    }
    RAHMEN.forEach((sel, i) => {
      el.querySelector(sel)?.animate(
        [{ boxShadow: "0 0 0 0 rgba(34, 211, 238, 0.85)" }, { boxShadow: "0 0 0 14px rgba(34, 211, 238, 0)" }],
        { duration: 720, delay: 240 + i * 80, easing: "ease-out" },
      )
    })
  }, [puls])

  // Den Satz an den Schluss der Seite weitergeben, sobald jemand selbst etwas eingegeben oder gewählt hat.
  useEffect(() => {
    if (!veraendert.current || tipper.current) return
    window.dispatchEvent(new CustomEvent(SATZ_EREIGNIS, { detail: { name: n, satz: s } }))
  }, [n, s, puls])

  const { b, h } = mass
  const ecken: [number, number][] = [[0, 0], [b, 0], [0, h], [b, h]]

  return (
    <div className="kreuz" role="group" aria-labelledby={`${id}-titel`} ref={kreuz}>
      <svg className="kreuz__x" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line className="kreuz__strich kreuz__strich--blau" x1="0" y1="100" x2="100" y2="0" />
        <line className="kreuz__luecke" x1="0" y1="0" x2="100" y2="100" />
        <line className="kreuz__strich kreuz__strich--cyan" x1="0" y1="0" x2="100" y2="100" />
      </svg>
      {b > 0 && (
        <svg className="puls" viewBox={`0 0 ${b} ${h}`} aria-hidden="true">
          {ecken.map(([x, y]) => {
            const l = Math.hypot(x - b / 2, y - h / 2)
            return (
              <line
                key={`${x}-${y}`}
                className="puls__linie"
                x1={b / 2}
                y1={h / 2}
                x2={x}
                y2={y}
                data-laenge={l}
                strokeDasharray={`90 ${Math.ceil(l) + 200}`}
                strokeDashoffset={90}
              />
            )
          })}
        </svg>
      )}

      <div className="kreuz__mitte">
        <p className="kreuz__titel" id={`${id}-titel`}>
          Ein Satz, vier Medien
        </p>
        <div className="nur-js kreuz__felder">
          <label className="feld">
            <span>Euer Name</span>
            <input
              value={name}
              maxLength={28}
              onChange={(e) => {
                veraendert.current = true
                setName(e.target.value)
                spaeterSenden()
              }}
              onFocus={(e) => name === STANDARD_NAME && e.target.select()}
            />
          </label>
          <label className="feld">
            <span>Euer Satz</span>
            <textarea
              value={satz}
              maxLength={80}
              rows={2}
              onChange={(e) => {
                veraendert.current = true
                tippenStoppen()
                setSatz(e.target.value)
                spaeterSenden()
              }}
            />
          </label>
          <div className="kreuz__beispiele" role="group" aria-label="Beispielsätze">
            {BEISPIELE.map((bsp) => (
              <button
                key={bsp.knopf}
                type="button"
                className="beispiel"
                aria-pressed={satz === bsp.satz}
                onClick={() => tippen(bsp.satz)}
              >
                {bsp.knopf}
              </button>
            ))}
          </div>
          <a className="knopf" href={anfrageLink({ name: n, satz: s })}>
            Mit diesem Satz anfragen
          </a>
        </div>
        <noscript>
          <style>{".nur-js{display:none!important}.nur-ohne-js{display:block!important}"}</style>
        </noscript>
        <p className="nur-ohne-js kreuz__ohnejs">
          Mit JavaScript tippt ihr hier euren eigenen Satz ein und seht ihn sofort in allen vier Medien.
        </p>
      </div>

      <figure className="medium medium--video">
        <div className="video" style={{ backgroundImage: `url(${bildVideo})` }}>
          <div className="video__bauchbinde">
            <b>{n}</b>
            <span>{s}</span>
          </div>
          <span className="video__format" aria-hidden="true">16:9</span>
        </div>
        <figcaption>Video · Bauchbinde</figcaption>
      </figure>

      <figure className="medium medium--app">
        <div className="handy">
          <p className="handy__zeit" aria-hidden="true">{uhr}</p>
          <div className="mitteilung">
            <span className="mitteilung__icon" aria-hidden="true">{initiale}</span>
            <div>
              <p className="mitteilung__kopf"><b>{n}</b><span>jetzt</span></p>
              <p className="mitteilung__text">{s}</p>
            </div>
          </div>
        </div>
        <figcaption>App · Mitteilung</figcaption>
      </figure>

      <figure className="medium medium--post">
        <div className="post">
          <p className="post__handle">{handle}</p>
          <p className="post__satz">{s}</p>
          {bereit ? (
            <p className="post__fuss">
              <button
                type="button"
                className="post__herz"
                aria-pressed={gefaellt}
                aria-label={gefaellt ? "Gefällt mir nicht mehr" : "Gefällt mir"}
                onClick={() => setGefaellt((g) => !g)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6.2.3.6.3.8 0 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
                </svg>
                <span>Gefällt {gefaellt ? 1 : 0}</span>
              </button>
              <span aria-hidden="true"> · Kommentieren</span>
            </p>
          ) : (
            <p className="post__fuss" aria-hidden="true">Gefällt 0 · Kommentieren</p>
          )}
        </div>
        <figcaption>Social · Beitrag 4:5</figcaption>
      </figure>

      <figure className="medium medium--web">
        <div className="browser">
          <p className="browser__leiste" aria-hidden="true"><i /><i /><i /><span>{domain(n)}</span></p>
          <div className="browser__seite">
            <p className="browser__marke">{n}</p>
            <p className="browser__satz">{s}</p>
            <span className="browser__knopf" aria-hidden="true">Kontakt</span>
          </div>
        </div>
        <figcaption>Website · Kopfbereich</figcaption>
      </figure>
    </div>
  )
}
