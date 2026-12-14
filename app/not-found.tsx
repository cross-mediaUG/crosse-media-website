import Link from "next/link"
import "./kreuzung.css"

export const metadata = { title: "Seite nicht gefunden · Cross-Media", robots: { index: false } }

export default function NotFound() {
  return (
    <div className="cm">
      <main className="wrap" style={{ padding: "96px 0", minHeight: "70vh" }}>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.6rem)", maxWidth: "16ch" }}>Diese Seite gibt es nicht</h1>
        <p style={{ color: "var(--grau)", margin: "20px 0 32px", maxWidth: "48ch" }}>
          Vielleicht hat sich die Adresse geändert. Auf der Startseite findest du alles, was wir machen, und wie du uns
          erreichst.
        </p>
        <Link className="knopf" href="/">
          Zur Startseite
        </Link>
      </main>
    </div>
  )
}
