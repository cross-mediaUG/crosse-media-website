"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"

// Schnittplatz: vier Spuren einer Timeline. Ein Clip setzt den Abspielkopf, der Monitor zeigt das Ausgabeformat.
// Ohne JavaScript stehen alle vier Leistungen untereinander (die Clips sind dann Sprungmarken).

type Spur = { id: string; name: string; tc: string; pos: number; a: string; b: string; farbe: string; label: string }

const SPUREN: Spur[] = [
  { id: "video", name: "V1 · Video", tc: "00:00:04:12", pos: 0.22, a: "4%", b: "44%", farbe: "var(--v1)", label: "Video" },
  { id: "web", name: "V2 · Website", tc: "00:00:09:03", pos: 0.5, a: "30%", b: "76%", farbe: "var(--v2)", label: "Website" },
  { id: "app", name: "V3 · App", tc: "00:00:14:20", pos: 0.74, a: "52%", b: "96%", farbe: "var(--v3)", label: "App" },
  { id: "konzept", name: "A1 · Konzept", tc: "00:00:01:00", pos: 0.06, a: "0%", b: "100%", farbe: "var(--a1)", label: "Konzept" },
]

function Offen() {
  return <span className="offen" title="Noch nicht bestätigt">[?]</span>
}

export default function Schnittplatz() {
  const [aktiv, setAktiv] = useState("video")
  const clips = useRef<(HTMLAnchorElement | null)[]>([])
  const spur = SPUREN.find((s) => s.id === aktiv) ?? SPUREN[0]

  useEffect(() => {
    document.documentElement.classList.add("js")
  }, [])

  function taste(e: KeyboardEvent<HTMLAnchorElement>, i: number) {
    const schritt = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key]
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault()
      setAktiv(SPUREN[i].id)
      return
    }
    if (!schritt) return
    e.preventDefault()
    const n = (i + schritt + SPUREN.length) % SPUREN.length
    setAktiv(SPUREN[n].id)
    clips.current[n]?.focus()
  }

  const an = (id: string) => (aktiv === id ? " ist-aktiv" : "")

  return (
    <div className="schnitt">
      <div className="monitor monitor--quelle">
        <div className="monitor__leiste">
          <span>{spur.name}</span>
          <span className="tc">{spur.tc}</span>
        </div>
        <div className="monitor__bild monitor__bild--hell">
          <div className={"ansicht ansicht--video" + an("video")}>
            <div className="vid">
              <span className="vid__rahmen vid__rahmen--hoch" />
              <span className="vid__rahmen vid__rahmen--quadrat" />
              <span className="vid__play" />
              <span className="vid__fmt">16:9</span>
            </div>
          </div>
          <div className={"ansicht ansicht--web" + an("web")}>
            <div className="browser">
              <div className="browser__leiste"><i /><i /><i /><span /></div>
              <div className="browser__seite">
                <span className="b b--titel" /><span className="b b--zeile" /><span className="b b--zeile b--kurz" />
                <span className="b b--knopf" />
                <div className="browser__karten"><span /><span /><span /></div>
              </div>
            </div>
          </div>
          <div className={"ansicht ansicht--app" + an("app")}>
            <div className="handy">
              <span className="handy__insel" />
              <span className="b b--titel" />
              <div className="handy__liste"><span /><span /><span /><span /></div>
              <div className="handy__leiste"><i /><i /><i /></div>
            </div>
          </div>
          <div className={"ansicht ansicht--konzept" + an("konzept")}>
            <div className="plan">
              <span className="plan__quelle">1 Kampagne</span>
              <svg className="plan__linien" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
                <path d="M150 0 C150 50 40 50 40 120 M150 0 V120 M150 0 C150 50 260 50 260 120" />
              </svg>
              <div className="plan__ziele"><span>Video</span><span>Website</span><span>Social Media</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="beschreibungen">
        <article className={"beschreibung" + an("video")} id="spur-video">
          <p className="spur-label"><span className="punkt" style={{ ["--f" as string]: "var(--v1)" }} />V1 · Video</p>
          <h3>Videos für Kampagnen</h3>
          <p>Wir schneiden Videos für Kampagnen von Verbänden und Initiativen. Aus dem Material entstehen die Fassungen, die für die Kampagne gebraucht werden.</p>
          <ul>
            <li>Schnitt von Kampagnenvideos</li>
            <li>Fassungen für verschiedene Kanäle <Offen /></li>
            <li>Dreh <Offen /></li>
          </ul>
        </article>
        <article className={"beschreibung" + an("web")} id="spur-web">
          <p className="spur-label"><span className="punkt" style={{ ["--f" as string]: "var(--v2)" }} />V2 · Website</p>
          <h3>Websites, die schnell und sicher sind</h3>
          <p>Firmenwebsites, gebaut fürs Handy und ohne Tracking, so wie diese hier. Auf Wunsch auch mit WordPress, damit du Inhalte selbst pflegen kannst.</p>
          <ul>
            <li>Umsetzung mit Next.js oder WordPress</li>
            <li>Impressum und Datenschutzhinweis</li>
            <li>Sicherheits-Header und regelmäßige Updates</li>
          </ul>
        </article>
        <article className={"beschreibung" + an("app")} id="spur-app">
          <p className="spur-label"><span className="punkt" style={{ ["--f" as string]: "var(--v3)" }} />V3 · App</p>
          <h3>Apps für iPhone und Android</h3>
          <p>Wir entwickeln Apps für beide Systeme aus einem Code und bringen sie in den App Store und zu Google Play.</p>
          <ul>
            <li>Eine Codebasis für iOS und Android (Flutter)</li>
            <li>Store-Einträge und Veröffentlichung</li>
            <li>Testversionen vor dem Start</li>
          </ul>
        </article>
        <article className={"beschreibung" + an("konzept")} id="spur-konzept">
          <p className="spur-label"><span className="punkt" style={{ ["--f" as string]: "var(--a1)" }} />A1 · Konzept</p>
          <h3>Medienkonzepte für Kampagnen</h3>
          <p>Wir planen mit, welcher Inhalt auf welchem Kanal läuft, damit Video, Website und Social Media zusammenpassen.</p>
          <ul>
            <li>Kanäle und Formate festlegen <Offen /></li>
            <li>Ein Stil über alle Medien <Offen /></li>
          </ul>
        </article>
      </div>

      <div className="timeline" role="group" aria-label="Spuren der Timeline">
        <div className="timeline__lineal" aria-hidden="true">
          <span>00:00</span><span>00:05</span><span>00:10</span><span>00:15</span><span>00:20</span>
        </div>
        {SPUREN.map((s, i) => (
          <div key={s.id} className={"timeline__spur" + (s.id === "konzept" ? " timeline__spur--ton" : "")}>
            <span className="timeline__name">{s.name.slice(0, 2)}</span>
            <div className="timeline__bahn">
              <a
                ref={(el) => { clips.current[i] = el }}
                className={"clip" + (s.id === "konzept" ? " clip--ton" : "") + an(s.id)}
                href={"#spur-" + s.id}
                role="button"
                aria-pressed={aktiv === s.id}
                aria-controls={"spur-" + s.id}
                tabIndex={aktiv === s.id ? 0 : -1}
                style={{ ["--a" as string]: s.a, ["--b" as string]: s.b, ["--f" as string]: s.farbe }}
                onClick={(e) => { e.preventDefault(); setAktiv(s.id) }}
                onKeyDown={(e) => taste(e, i)}
              >
                {s.label}
              </a>
            </div>
          </div>
        ))}
        <i className="timeline__kopf" aria-hidden="true" style={{ ["--pos" as string]: String(spur.pos) }} />
      </div>
    </div>
  )
}
