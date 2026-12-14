"use client"

// Das kreative Element der Startseite (Skill website-design, 14.12.2026):
// Ein Satz steht im Kreuzungspunkt des X und erscheint gleichzeitig in vier Medien.
// Oben das Video (Bauchbinde 16:9), unten die Website, links die App-Mitteilung, rechts der Social-Beitrag.
// Ohne JavaScript steht der Beispielsatz fest in allen vier Medien, die Eingabe ist dann ausgeblendet.

import { useId, useMemo, useState } from "react"

const BEISPIELE = [
  { knopf: "Öffnungszeiten", satz: "Ab Januar haben wir samstags bis 16 Uhr offen." },
  { knopf: "Wir stellen ein", satz: "Wir suchen Verstärkung: Ausbildung ab September." },
  { knopf: "Offene Tür", satz: "Tag der offenen Tür am Sonntag, 10 bis 17 Uhr." },
  { knopf: "Online", satz: "Neu bei uns: Bestellen geht jetzt auch online." },
]

const MAIL = "crossmediaug@cross-media.tech"
const STANDARD_NAME = "Dein Betrieb"

function domain(name: string) {
  const s = name
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24)
  return (s || "dein-betrieb") + ".de"
}

export default function Kreuzung({ bildVideo }: { bildVideo: string }) {
  const [name, setName] = useState(STANDARD_NAME)
  const [satz, setSatz] = useState(BEISPIELE[0].satz)
  const id = useId()

  const n = name.trim() || STANDARD_NAME
  const s = satz.trim() || "Hier steht dein Satz."
  const initiale = n.charAt(0).toUpperCase()
  const handle = "@" + domain(n).replace(/\.de$/, "").replace(/-/g, "")

  const mailto = useMemo(() => {
    const body =
      `Hallo Cross-Media,\n\nwir sind: ${n}\nDiesen Satz wollen wir in Video, Website, App und Social bringen:\n„${s}“\n\n` +
      `Was wir uns dazu vorstellen:\n\n`
    return `mailto:${MAIL}?subject=${encodeURIComponent("Anfrage über cross-media.tech")}&body=${encodeURIComponent(body)}`
  }, [n, s])

  return (
    <div className="kreuz" role="group" aria-labelledby={`${id}-titel`}>
      <svg className="kreuz__x" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line className="kreuz__strich kreuz__strich--blau" x1="0" y1="100" x2="100" y2="0" />
        <line className="kreuz__luecke" x1="0" y1="0" x2="100" y2="100" />
        <line className="kreuz__strich kreuz__strich--cyan" x1="0" y1="0" x2="100" y2="100" />
      </svg>

      <div className="kreuz__mitte">
        <p className="kreuz__titel" id={`${id}-titel`}>
          Ein Satz, vier Medien
        </p>
        <div className="nur-js kreuz__felder">
          <label className="feld">
            <span>Euer Name</span>
            <input value={name} maxLength={28} onChange={(e) => setName(e.target.value)} onFocus={(e) => name === STANDARD_NAME && e.target.select()} />
          </label>
          <label className="feld">
            <span>Euer Satz</span>
            <textarea value={satz} maxLength={80} rows={2} onChange={(e) => setSatz(e.target.value)} />
          </label>
          <div className="kreuz__beispiele" role="group" aria-label="Beispielsätze">
            {BEISPIELE.map((b) => (
              <button
                key={b.knopf}
                type="button"
                className="beispiel"
                aria-pressed={satz === b.satz}
                onClick={() => setSatz(b.satz)}
              >
                {b.knopf}
              </button>
            ))}
          </div>
          <a className="knopf" href={mailto}>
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
          <p className="handy__zeit" aria-hidden="true">07:30</p>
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
          <p className="post__fuss" aria-hidden="true">Gefällt 0 · Kommentieren</p>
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
