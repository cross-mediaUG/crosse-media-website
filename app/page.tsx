import Link from "next/link"
import Schnittplatz from "@/components/Schnittplatz"
import Timecode from "@/components/Timecode"
import "./schnittplatz.css"

// Startseite „Schnittplatz“ (Skill website-modernisieren, Modus Echt, 13.12.2026).
// Nur belegte Angaben. Was noch nicht bestätigt ist, trägt sichtbar [?] (Klasse .offen).

const MARKE = (
  <svg className="marke__x" viewBox="0 0 64 64" aria-hidden="true">
    <line x1="49" y1="15" x2="15" y2="49" stroke="#3080ff" strokeWidth="12" strokeLinecap="round" />
    <line x1="15" y1="15" x2="49" y2="49" stroke="#141417" strokeWidth="19" strokeLinecap="round" />
    <line x1="15" y1="15" x2="49" y2="49" stroke="#00d2ef" strokeWidth="12" strokeLinecap="round" />
    <circle cx="19" cy="19" r="2.2" fill="#141417" opacity=".6" />
    <circle cx="45" cy="45" r="2.2" fill="#141417" opacity=".6" />
  </svg>
)

function Offen() {
  return <span className="offen" title="Noch nicht bestätigt">[?]</span>
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#inhalt">Zum Inhalt springen</a>

      <header className="kopf">
        <div className="wrap kopf__zeile">
          <a className="marke" href="#top" aria-label="Cross-Media, zum Seitenanfang">
            {MARKE}
            <span className="marke__wort">Cross<b>Media</b></span>
          </a>
          <nav className="kopf__nav" aria-label="Hauptmenü">
            <a href="#leistungen">Leistungen</a>
            <a href="#ablauf">Ablauf</a>
            <a href="#team">Team</a>
          </nav>
          <a className="knopf knopf--klein" href="#kontakt">Projekt anfragen</a>
        </div>
      </header>

      <main id="inhalt">
        <section className="held" id="top">
          <div className="wrap held__raster">
            <div className="held__text eintritt">
              <p className="spur-label"><span className="punkt punkt--rec" aria-hidden="true" />Medienagentur · Fellheim, Unterallgäu</p>
              <h1>Video, Websites und Apps aus dem Unterallgäu</h1>
              <p className="held__unter">
                Wir schneiden Videos für Kampagnen, bauen Websites und Apps und entwickeln Medienkonzepte. Alles aus einer Hand, mit einem Ansprechpartner.
              </p>
              <div className="held__knoepfe">
                <a className="knopf" href="#kontakt">Projekt anfragen</a>
                <a className="knopf knopf--leise" href="#leistungen">Leistungen ansehen</a>
              </div>
            </div>
            <div className="monitor monitor--pgm eintritt eintritt--2" aria-hidden="true">
              <div className="monitor__leiste"><span>PGM</span><Timecode /><span>25p</span></div>
              <div className="monitor__bild">
                <span className="ecke ecke--lo" /><span className="ecke ecke--ro" /><span className="ecke ecke--lu" /><span className="ecke ecke--ru" />
                <p className="wortmarke"><span>Cross</span><span>Media</span></p>
                <p className="monitor__claim">{"// Building the future of and across media"}</p>
              </div>
              <div className="mini-timeline">
                <span style={{ ["--a" as string]: "4%", ["--b" as string]: "44%", ["--f" as string]: "var(--v1)" }} />
                <span style={{ ["--a" as string]: "30%", ["--b" as string]: "78%", ["--f" as string]: "var(--v2)" }} />
                <span style={{ ["--a" as string]: "52%", ["--b" as string]: "96%", ["--f" as string]: "var(--v3)" }} />
                <span style={{ ["--a" as string]: "0%", ["--b" as string]: "100%", ["--f" as string]: "var(--a1)" }} />
                <i className="mini-timeline__kopf" />
              </div>
            </div>
          </div>
        </section>

        <section className="abschnitt" id="leistungen">
          <div className="wrap">
            <p className="marker"><span className="tc">00:00:12:00</span> Leistungen</p>
            <h2>Vier Spuren, ein Projekt.</h2>
            <p className="einleitung">Tippe auf eine Spur. Der Monitor zeigt, was am Ende dabei rauskommt.</p>
            <Schnittplatz />
          </div>
        </section>

        <section className="abschnitt" id="ablauf">
          <div className="wrap">
            <p className="marker"><span className="tc">00:00:24:00</span> Ablauf</p>
            <h2>So läuft ein Projekt mit uns</h2>
            <p className="einleitung">Drei Marken auf der Timeline. <Offen /></p>
            <ol className="ablauf">
              <li><span className="ablauf__marke">In</span><span className="tc">01</span><h3>Gespräch</h3><p>Du erzählst, was du vorhast, und wir klären, was wir dafür brauchen. <Offen /></p></li>
              <li><span className="ablauf__marke">Schnitt</span><span className="tc">02</span><h3>Entwurf und Rohschnitt</h3><p>Du siehst eine Vorschau, als Link oder Testversion, und sagst, was noch anders soll. <Offen /></p></li>
              <li><span className="ablauf__marke">Out</span><span className="tc">03</span><h3>Ausspielen</h3><p>Wir liefern die fertigen Formate und stellen sie online. <Offen /></p></li>
            </ol>
          </div>
        </section>

        <section className="abschnitt" id="team">
          <div className="wrap team">
            <div>
              <p className="marker"><span className="tc">00:00:31:00</span> Team</p>
              <h2>Thore und Bjarne Zimmer aus Fellheim</h2>
              <p className="einleitung">
                Hinter Cross-Media stehen Thore Zimmer und Bjarne Zimmer. Bei uns sprichst du direkt mit den Leuten, die dein Projekt umsetzen.
              </p>
            </div>
            <dl className="fakten">
              <div><dt>Sitz</dt><dd>Fellheim, Landkreis Unterallgäu</dd></div>
              <div><dt>Geschäftsführung</dt><dd>Thore Zimmer</dd></div>
              <div><dt>Diese Website</dt><dd>keine Cookies, kein Tracking, nichts von Drittanbietern</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="schluss" id="kontakt">
        <div className="wrap">
          <p className="marker"><span className="tc">00:00:36:00</span> Kontakt</p>
          <h2 className="schluss__titel">Dein Projekt auf unsere Timeline</h2>
          <p className="einleitung">Ruf an oder schreib uns, was du vorhast. Ein Satz reicht für den Anfang.</p>
          <div className="held__knoepfe">
            <a className="knopf" href="tel:+4915122797305">Anrufen: +49 1512 2797305</a>
            <Link className="knopf knopf--leise" href="/impressum#kontakt">E-Mail-Adresse ansehen</Link>
          </div>
          <div className="fuss">
            <p>© {new Date().getFullYear()} Cross-Media UG (haftungsbeschränkt) · Schloßblick 14, 87748 Fellheim</p>
            <p>
              <Link href="/impressum">Impressum</Link> · <Link href="/impressum#datenschutz">Datenschutz</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
