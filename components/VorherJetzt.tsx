"use client"

// Vorher und jetzt: unsere eigene Startseite im Vergleich (Idee von Bjarne, Vorschlag „bewegung“, 15.12.2026).
// Vorher ist der erste Entwurf vom 13.12.2026 (Branch neuer-auftritt, vor den Website-Skills, nie live), nur der
// erste Bildschirm, ohne Namen. Jetzt ist die Startseite vom 14.12.2026.
// Die alte Seite liegt über der neuen und wird an einer Linie abgeschnitten. Die Linie wandert in einer Schleife hin
// und her, solange der Vergleich zu sehen ist. Ziehen (Maus, Finger) oder Pfeiltasten übernehmen, der Knopf hält die
// Schleife an (Bewegung über 5 Sekunden braucht eine Pause, WCAG 2.2.2). Bei „weniger Bewegung“ startet sie nicht.
// Ohne JavaScript steht die Linie fest in der Mitte.

import { useEffect, useRef, useState } from "react"

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
const ORDNER = `${BASE}/bilder/vorher-jetzt`

// Schleife: [Dauer in ms, Anteil Vorher am Anfang, am Ende]
const ABLAUF: [number, number, number][] = [
  [1300, 100, 100],
  [1800, 100, 0],
  [2800, 0, 0],
  [1800, 0, 100],
]
const GESAMT = ABLAUF.reduce((s, [d]) => s + d, 0)

const weich = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function anteilBei(zeit: number) {
  let t = zeit % GESAMT
  for (const [d, a, b] of ABLAUF) {
    if (t < d) return a + (b - a) * weich(t / d)
    t -= d
  }
  return 100
}

// Wo in der Schleife steht die Linie gerade? Damit es nach dem Ziehen ohne Sprung weitergeht.
function zeitFuer(anteil: number) {
  const [d0, , ] = ABLAUF[0]
  const [d1] = ABLAUF[1]
  let beste = 0
  let abstand = Infinity
  for (let t = 0; t <= d1; t += 10) {
    const a = 100 - 100 * weich(t / d1)
    if (Math.abs(a - anteil) < abstand) {
      abstand = Math.abs(a - anteil)
      beste = d0 + t
    }
  }
  return beste
}

export default function VorherJetzt() {
  const [laeuft, setLaeuft] = useState(false)
  const [sichtbar, setSichtbar] = useState(false)
  const [anteilText, setAnteilText] = useState(50)
  const kasten = useRef<HTMLDivElement>(null)
  const regler = useRef<HTMLInputElement>(null)
  const anteil = useRef(50)
  const zeit = useRef(0)
  const zieht = useRef(false)

  const setzen = (a: number) => {
    const wert = Math.max(0, Math.min(100, a))
    anteil.current = wert
    kasten.current?.style.setProperty("--vorher", `${wert}%`)
    if (regler.current) regler.current.value = String(Math.round(wert))
  }

  useEffect(() => {
    const el = kasten.current
    if (!el) return
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setzen(100)
      setLaeuft(true)
    }
    const io = new IntersectionObserver(([e]) => setSichtbar(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!laeuft || !sichtbar) return
    let raf = 0
    let letzte = performance.now()
    const schritt = (jetzt: number) => {
      zeit.current = (zeit.current + (jetzt - letzte)) % GESAMT
      letzte = jetzt
      setzen(anteilBei(zeit.current))
      raf = requestAnimationFrame(schritt)
    }
    raf = requestAnimationFrame(schritt)
    return () => cancelAnimationFrame(raf)
  }, [laeuft, sichtbar])

  const anhalten = () => {
    setLaeuft(false)
    setAnteilText(Math.round(anteil.current))
  }

  const ausZeiger = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setzen(((e.clientX - r.left) / r.width) * 100)
  }

  return (
    <div className="vj" ref={kasten}>
      <div className="vj__fenster">
        <p className="vj__leiste" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>cross-media.tech</span>
        </p>
        <div
          className="vj__bild"
          onPointerDown={(e) => {
            zieht.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            anhalten()
            ausZeiger(e)
          }}
          onPointerMove={(e) => zieht.current && ausZeiger(e)}
          onPointerUp={() => {
            zieht.current = false
            setAnteilText(Math.round(anteil.current))
          }}
          onPointerCancel={() => (zieht.current = false)}
        >
          <div className="vj__ebene vj__ebene--jetzt">
            <picture>
              <source media="(max-width: 699px)" srcSet={`${ORDNER}/jetzt-390.webp`} width={780} height={1688} />
              <img
                src={`${ORDNER}/jetzt-1440.webp`}
                width={1440}
                height={900}
                loading="lazy"
                draggable={false}
                alt="cross-media.tech jetzt: Überschrift „Video, Website und App aus einer Hand“, darunter das X mit einem Satz in vier Medien"
              />
            </picture>
            <span className="vj__marke vj__marke--jetzt" aria-hidden="true">Jetzt</span>
          </div>
          <div className="vj__ebene vj__ebene--vorher">
            <picture>
              <source media="(max-width: 699px)" srcSet={`${ORDNER}/vorher-390.webp`} width={780} height={1688} />
              <img
                src={`${ORDNER}/vorher-1440.webp`}
                width={1440}
                height={900}
                loading="lazy"
                draggable={false}
                alt="Erster Entwurf für cross-media.tech: großer Schriftzug Cross Media in der Mitte, darunter zwei Knöpfe vor leuchtendem Hintergrund"
              />
            </picture>
            <span className="vj__marke vj__marke--vorher" aria-hidden="true">Vorher</span>
          </div>
          <span className="vj__linie" aria-hidden="true">
            <span className="vj__griff">
              <svg viewBox="0 0 24 24">
                <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </span>
          </span>
          <input
            ref={regler}
            className="vj__regler nur-js"
            type="range"
            min={0}
            max={100}
            step={1}
            defaultValue={50}
            aria-label="Vergleich: Anteil der alten Seite in Prozent"
            aria-valuetext={`${anteilText} Prozent vorher`}
            onInput={(e) => {
              anhalten()
              setzen(Number(e.currentTarget.value))
            }}
            onChange={(e) => setAnteilText(Number(e.currentTarget.value))}
          />
        </div>
      </div>
      <div className="vj__leiste-unten nur-js">
        <button
          type="button"
          className="vj__pause"
          aria-pressed={!laeuft}
          onClick={() => {
            if (laeuft) {
              anhalten()
            } else {
              zeit.current = zeitFuer(anteil.current)
              setLaeuft(true)
            }
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {laeuft ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
          </svg>
          {laeuft ? "Schleife anhalten" : "Schleife abspielen"}
        </button>
        <p className="vj__tipp">Oder selbst ziehen: links vorher, rechts jetzt.</p>
      </div>
    </div>
  )
}
