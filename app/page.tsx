import Link from "next/link"

const MAIL = "crossmediaug@cross-media.tech"

const LEISTUNGEN = [
  {
    titel: "Video",
    text: "Schnitt für Kampagnen-, Image- und Interviewvideos. Aus Rohmaterial werden Clips, die auf Website, Social Media und Leinwand funktionieren.",
    punkte: ["Kampagnen & Imagefilme", "Interviewreihen", "Social-Media-Clips"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    titel: "Websites",
    text: "Moderne, schnelle und sichere Websites, die sich leicht pflegen lassen. Auch als Relaunch einer bestehenden Seite.",
    punkte: ["Neubau & Relaunch", "Schnell und sicher", "Einfach zu pflegen"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18" />
        <circle cx="6.5" cy="6.5" r=".6" fill="currentColor" />
        <circle cx="8.8" cy="6.5" r=".6" fill="currentColor" />
      </svg>
    ),
  },
  {
    titel: "Apps",
    text: "Apps für iOS und Android, von der ersten Idee über das Design bis zur Veröffentlichung im App Store und bei Google Play.",
    punkte: ["iOS & Android", "Konzept & Design", "Bis in den Store"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
    ),
  },
  {
    titel: "Medienkonzepte",
    text: "Welche Botschaft, welcher Kanal, welches Format? Wir denken Kampagnen über alle Medien hinweg mit, bevor produziert wird.",
    punkte: ["Kampagnenidee", "Kanäle & Formate", "Alles aus einer Hand"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <circle cx="4.5" cy="6" r="1.8" />
        <circle cx="19.5" cy="6" r="1.8" />
        <circle cx="12" cy="20.5" r="1.8" />
        <path d="M6 7.2l3.6 3M18 7.2l-3.6 3M12 15v3.7" />
      </svg>
    ),
  },
]

const SCHRITTE = [
  { nr: "01", titel: "Gespräch", text: "Sie erzählen uns, was Sie vorhaben. Wir hören zu, fragen nach und sagen ehrlich, was sinnvoll ist." },
  { nr: "02", titel: "Entwurf & Vorschau", text: "Sie bekommen einen konkreten Entwurf oder eine Vorschau zum Anklicken, bevor etwas fertig gebaut wird." },
  { nr: "03", titel: "Umsetzung & Livegang", text: "Wir setzen um, testen gründlich und bringen alles online. Danach sind wir für Änderungen weiter da." },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-zinc-300 relative overflow-hidden">
      {/* Hintergrund: Raster und leuchtende Flächen wie bisher */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_40%_at_50%_15%,black,transparent)]" />
      <div className="pointer-events-none absolute top-24 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
      <div
        className="pointer-events-none absolute top-72 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      {/* Kopfzeile */}
      <header className="relative z-10 max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <a href="#start" className="font-bold tracking-tight text-white text-lg">
          CROSS<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">MEDIA</span>
        </a>
        <nav className="hidden sm:flex gap-8 text-sm text-zinc-400">
          <a href="#leistungen" className="hover:text-cyan-400 transition-colors">Leistungen</a>
          <a href="#ablauf" className="hover:text-cyan-400 transition-colors">Ablauf</a>
          <a href="#kontakt" className="hover:text-cyan-400 transition-colors">Kontakt</a>
        </nav>
      </header>

      {/* Einstieg */}
      <section id="start" className="relative z-10 max-w-4xl mx-auto px-6 pt-16 pb-28 sm:pt-24 text-center">
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold text-white tracking-tight">
          CROSS
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">MEDIA</span>
        </h1>
        <div className="mx-auto mt-3 h-px w-64 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
        <p className="mt-10 text-2xl md:text-3xl text-white font-medium">Video, Websites und Apps aus einer Hand.</p>
        <p className="mt-5 text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
          Wir sind ein kleines Medienstudio aus dem Allgäu. Wir schneiden Videos, bauen moderne Websites und entwickeln
          Apps, vom ersten Entwurf bis zum Livegang.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`mailto:${MAIL}?subject=Projektanfrage`}
            className="px-7 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-zinc-950 font-semibold hover:opacity-90 transition-opacity"
          >
            Projekt anfragen
          </a>
          <a
            href="#leistungen"
            className="px-7 py-3 rounded-full border border-zinc-600 text-zinc-200 hover:border-cyan-500 hover:text-cyan-400 transition-colors"
          >
            Leistungen ansehen
          </a>
        </div>
        <p className="mt-12 text-sm text-zinc-500 font-mono">{"// Building the future of and across media"}</p>
      </section>

      {/* Leistungen */}
      <section id="leistungen" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-400 text-center">Leistungen</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white text-center">Was wir für Sie machen</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEISTUNGEN.map((l) => (
            <div
              key={l.titel}
              className="rounded-2xl border border-zinc-700/50 bg-zinc-900/60 backdrop-blur-sm p-6 hover:border-cyan-500/50 transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                {l.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{l.titel}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{l.text}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-zinc-300">
                {l.punkte.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Ablauf */}
      <section id="ablauf" className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-400 text-center">Ablauf</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white text-center">So arbeiten wir</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SCHRITTE.map((s) => (
            <div key={s.nr} className="relative rounded-2xl border border-zinc-700/50 bg-zinc-900/40 p-6">
              <span className="font-mono text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                {s.nr}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">{s.titel}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Über uns */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-400">Über uns</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">Klein, schnell, persönlich</h2>
        <p className="mt-6 text-lg leading-relaxed text-zinc-400">
          Hinter Cross-Media stehen Thore und Bjarne Zimmer. Bei uns gibt es keine langen Abstimmungsrunden: Sie sprechen
          direkt mit den Leuten, die Ihr Projekt umsetzen.
        </p>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Lassen Sie uns sprechen</h2>
          <p className="mt-4 text-zinc-400">
            Schreiben Sie uns kurz, worum es geht. Wir melden uns schnell zurück.
          </p>
          <a
            href={`mailto:${MAIL}?subject=Projektanfrage`}
            className="mt-8 inline-block text-xl sm:text-2xl font-semibold text-cyan-400 hover:text-cyan-300 underline underline-offset-8 decoration-cyan-500/40 break-all"
          >
            {MAIL}
          </a>
        </div>
      </section>

      {/* Rechtlicher Footer: Impressum & Datenschutz von jeder Seite erreichbar */}
      <footer className="relative z-10 w-full text-center text-xs text-zinc-500 py-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 border-t border-zinc-800">
        <span>© {new Date().getFullYear()} Cross-Media UG (haftungsbeschränkt)</span>
        <div className="flex gap-4">
          <Link
            href="/impressum"
            className="text-zinc-400 hover:text-cyan-400 transition-colors underline underline-offset-4"
          >
            Impressum &amp; Datenschutz
          </Link>
        </div>
      </footer>
    </main>
  )
}
