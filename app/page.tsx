import Link from "next/link"
import Kreuzung from "@/components/Kreuzung"
import VorherJetzt from "@/components/VorherJetzt"
import SchlussAnfrage from "@/components/SchlussAnfrage"
import Bewegung from "@/components/Bewegung"
import "./kreuzung.css"
import "./bewegung.css"

// Startseite „Kreuzung“ (Skill website-design, Modus Echt, 14.12.2026).
// Grundriss: das X aus Cross-Media. Im Kreuzungspunkt steht ein Satz, die vier Arme sind die Medien.
// Nur belegte Angaben. Keine Kundenprojekte (keine Zustimmung), keine Klarnamen, keine Telefonnummer bis es eine
// Geschäftsnummer gibt (Thore, 14.12.2026).
// Vorschlag „bewegung“ (15.12.2026): mehr Bewegung und Interaktion (Bjarne), Vorher/Jetzt-Vergleich der eigenen Seite.

const MARKE = (
  <svg className="marke__x" viewBox="0 0 64 64" aria-hidden="true">
    <line x1="49" y1="15" x2="15" y2="49" stroke="#3b82f6" strokeWidth="12" strokeLinecap="round" />
    <line x1="15" y1="15" x2="49" y2="49" stroke="#101216" strokeWidth="20" strokeLinecap="round" />
    <line x1="15" y1="15" x2="49" y2="49" stroke="#22d3ee" strokeWidth="12" strokeLinecap="round" />
  </svg>
)

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
const BILD_VIDEO = `${BASE}/bilder/fellheim-video.webp`

export default function Page() {
  return (
    <div className="cm">
      <Bewegung />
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
            <h2 id="medien-titel">
              Einmal erzählt,
              <br /> überall zu sehen
            </h2>
            <div className="medien__raster">
              <article className="arm arm--video" data-auftritt="">
                <h3>Video</h3>
                <p>
                  Wir schneiden Kampagnenvideos und Interviewreihen und liefern jede Fassung, die ihr braucht: quer
                  für die Leinwand, hochkant für Reels, kurz für die Website.
                </p>
              </article>
              <article className="arm arm--web" data-auftritt="">
                <h3>Websites</h3>
                <p>
                  Schnelle Seiten ohne Baukasten-Ballast. Diese hier zum Beispiel: statisch ausgeliefert, ohne
                  Cookies, ohne Tracking, Schriften vom eigenen Server.
                </p>
              </article>
              <article className="arm arm--app" data-auftritt="">
                <h3>Apps</h3>
                <p>
                  Apps für iPhone und Android, vom ersten Entwurf bis zur Veröffentlichung im App Store und bei
                  Google Play.
                </p>
              </article>
              <article className="arm arm--konzept" data-auftritt="">
                <h3>Medienkonzepte</h3>
                <p>
                  Wir planen, welcher Inhalt in welchen Kanal gehört, und setzen es selbst um: Video, Website, App
                  und Beitrag aus einem einzigen Gespräch.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="vorher" id="vorher" aria-labelledby="vorher-titel">
          <div className="wrap vorher__raster">
            <div className="vorher__kopf">
              <h2 id="vorher-titel">Unsere eigene Seite, vorher und jetzt</h2>
              <p>
                Unser erster Entwurf für diese Seite sah aus wie viele andere: großes Logo in der Mitte, zwei Knöpfe,
                Leuchten im Hintergrund. Heute sagt die Seite in einem Satz, was wir machen, und ihr könnt es gleich
                ausprobieren. Zieht die Linie und vergleicht selbst.
              </p>
            </div>
            <VorherJetzt />
          </div>
        </section>

        <section className="wir" id="wir" aria-labelledby="wir-titel">
          <div className="wrap wir__raster">
            <figure className="wir__bild" data-auftritt="">
              <img src={`${BASE}/bilder/schloss-fellheim.webp`} alt="Schloss Fellheim" width={1080} height={810} loading="lazy" />
            </figure>
            <div className="wir__text">
              <h2 id="wir-titel">Ein kleines Team in Fellheim</h2>
              <p>
                Wir sitzen mit einem kleinen Team in Fellheim im Illertal, Landkreis Unterallgäu, nördlich von
                Memmingen. Ihr sprecht direkt mit denen, die schneiden, gestalten und programmieren, ohne Umweg über
                eine Projektleitung.
              </p>
              <dl className="fakten">
                <div>
                  <dt>Firma</dt>
                  <dd>Cross-Media UG (haftungsbeschränkt)</dd>
                </div>
                <div>
                  <dt>Sitz</dt>
                  <dd>Fellheim, Landkreis Unterallgäu</dd>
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
            Schreibt uns, was ihr vorhabt. Wir melden uns mit einem Vorschlag, welches Medium was übernimmt.
          </p>
          <SchlussAnfrage />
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
