import Link from "next/link"
import Kreuzung from "@/components/Kreuzung"
import "./kreuzung.css"

// Startseite „Kreuzung“ (Skill website-design, Modus Echt, 14.12.2026).
// Grundriss: das X aus Cross-Media. Im Kreuzungspunkt steht ein Satz, die vier Arme sind die Medien.
// Nur belegte Angaben. Was noch eine Freigabe braucht, trägt sichtbar [?] (Klasse .offen).

const MARKE = (
  <svg className="marke__x" viewBox="0 0 64 64" aria-hidden="true">
    <line x1="49" y1="15" x2="15" y2="49" stroke="#3b82f6" strokeWidth="12" strokeLinecap="round" />
    <line x1="15" y1="15" x2="49" y2="49" stroke="#101216" strokeWidth="20" strokeLinecap="round" />
    <line x1="15" y1="15" x2="49" y2="49" stroke="#22d3ee" strokeWidth="12" strokeLinecap="round" />
  </svg>
)

function Offen({ grund }: { grund: string }) {
  return (
    <span className="offen" title={grund}>
      [?]
    </span>
  )
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
const BILD_VIDEO = `${BASE}/bilder/fellheim-video.webp`

export default function Page() {
  return (
    <div className="cm">
      <a className="skip" href="#inhalt">
        Zum Inhalt springen
      </a>

      <header className="kopf">
        <div className="wrap kopf__zeile">
          <a className="marke" href="#inhalt" aria-label="Cross-Media, zum Seitenanfang">
            {MARKE}
            <span className="marke__wort">Cross-Media</span>
          </a>
          <nav className="kopf__nav" aria-label="Hauptmenü">
            <a href="#medien">Leistungen</a>
            <a href="#arbeiten">Arbeiten</a>
            <a href="#wir">Wir</a>
            <a className="kopf__anfrage" href="#anfrage">Anfrage</a>
          </nav>
        </div>
      </header>

      <main id="inhalt">
        <section className="held" aria-labelledby="held-titel">
          <div className="wrap">
            <div className="held__kopf">
              <h1 id="held-titel">Video, Website und App aus einer Hand</h1>
              <p className="held__unter">
                Wir sind Cross-Media aus Fellheim im Unterallgäu. Ihr habt etwas zu sagen, wir bringen es in jedes
                Medium, in dem eure Leute unterwegs sind. Probiert es aus: Tippt euren eigenen Satz ein.
              </p>
            </div>
            <Kreuzung bildVideo={BILD_VIDEO} />
          </div>
        </section>

        <section className="medien" id="medien" aria-labelledby="medien-titel">
          <div className="wrap">
            <h2 id="medien-titel">Vier Arme, ein Projekt</h2>
            <div className="medien__raster">
              <article className="arm arm--video">
                <h3>Video</h3>
                <p>
                  Wir schneiden Kampagnenvideos und Interviewreihen und liefern jede Fassung, die ihr braucht: quer
                  für die Leinwand, hochkant für Reels, kurz für die Website.
                </p>
              </article>
              <article className="arm arm--web">
                <h3>Websites</h3>
                <p>
                  Schnelle Seiten ohne Baukasten-Ballast. Diese hier zum Beispiel: statisch ausgeliefert, ohne
                  Cookies, ohne Tracking, Schriften vom eigenen Server.
                </p>
              </article>
              <article className="arm arm--app">
                <h3>Apps</h3>
                <p>
                  Apps für iPhone und Android, vom ersten Entwurf bis zur Veröffentlichung im App Store und bei
                  Google Play.
                </p>
              </article>
              <article className="arm arm--konzept">
                <h3>Medienkonzepte</h3>
                <p>
                  Wir planen, welcher Inhalt in welchen Kanal gehört, und setzen es selbst um. Ihr erklärt es einmal,
                  wir machen daraus Video, Website, App und Beitrag.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="arbeiten" id="arbeiten" aria-labelledby="arbeiten-titel">
          <div className="wrap arbeiten__raster">
            <div>
              <h2 id="arbeiten-titel">Woran wir zuletzt gearbeitet haben</h2>
              <p className="arbeiten__hinweis">Kunden nennen wir mit Namen, sobald sie zugestimmt haben.</p>
            </div>
            <ul className="liste">
              <li>
                <span className="liste__jahr">2026</span>
                <span className="liste__was">
                  Kampagnenvideo „Made in Germany“ für einen Wirtschaftsverband <Offen grund="Freigabe des Kunden fehlt" />
                </span>
                <span className="liste__medium">Video</span>
              </li>
              <li>
                <span className="liste__jahr">2026</span>
                <span className="liste__was">cross-media.tech, die Seite, die ihr gerade lest</span>
                <span className="liste__medium">Website</span>
              </li>
              <li>
                <span className="liste__jahr">2025</span>
                <span className="liste__was">
                  Interviewreihe für eine Initiative aus der Wirtschaft <Offen grund="Freigabe des Kunden fehlt" />
                </span>
                <span className="liste__medium">Schnitt</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="wir" id="wir" aria-labelledby="wir-titel">
          <div className="wrap wir__raster">
            <figure className="wir__bild">
              <img src={`${BASE}/bilder/schloss-fellheim.webp`} alt="Schloss Fellheim" width={1080} height={810} loading="lazy" />
            </figure>
            <div className="wir__text">
              <h2 id="wir-titel">Thore und Bjarne Zimmer, Schloßblick 14</h2>
              <p>
                Cross-Media sind Thore Zimmer (Geschäftsführung) und Bjarne Zimmer. Ihr sprecht direkt mit denen, die
                schneiden, gestalten und programmieren, ohne Umweg über eine Projektleitung.
              </p>
              <p>Unser Sitz ist Fellheim im Illertal, Landkreis Unterallgäu, nördlich von Memmingen.</p>
              <dl className="fakten">
                <div>
                  <dt>Firma</dt>
                  <dd>Cross-Media UG (haftungsbeschränkt)</dd>
                </div>
                <div>
                  <dt>Sitz</dt>
                  <dd>Schloßblick 14, 87748 Fellheim</dd>
                </div>
                <div>
                  <dt>Diese Website</dt>
                  <dd>keine Cookies, kein Tracking, nichts von Drittanbietern</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="schluss" id="anfrage">
        <div className="wrap">
          <h2 className="schluss__titel">Ein Satz reicht für den Anfang</h2>
          <p className="schluss__text">
            Schreibt uns, was ihr vorhabt, oder ruft an. Wir melden uns mit einem Vorschlag, welches Medium was
            übernimmt.
          </p>
          <div className="schluss__knoepfe">
            <a className="knopf" href="mailto:crossmediaug@cross-media.tech?subject=Anfrage%20%C3%BCber%20cross-media.tech">
              Mail an crossmediaug@cross-media.tech
            </a>
            <a className="knopf knopf--leise" href="tel:+4915122797305">
              Anrufen: +49 1512 2797305
            </a>
          </div>
          <div className="fuss">
            <p>© {new Date().getFullYear()} Cross-Media UG (haftungsbeschränkt)</p>
            <p className="fuss__bilder">
              Fotos von Wikimedia Commons, als Zweiton bearbeitet:{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Schloss_Fellheim_01.JPG">Schloss Fellheim</a> von Mogadir (
              <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.de">CC BY-SA 3.0</a>),{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Fellheim_-_panoramio.jpg">Fellheim</a> von Richard Mayer (
              <a href="https://creativecommons.org/licenses/by/3.0/deed.de">CC BY 3.0</a>)
            </p>
            <p>
              <Link href="/impressum">Impressum</Link> · <Link href="/impressum#datenschutz">Datenschutz</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
