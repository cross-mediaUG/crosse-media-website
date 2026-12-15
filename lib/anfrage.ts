// Gemeinsamer Mail-Link für die Anfrage: oben im Kreuz und unten im Schluss (Vorschlag „bewegung“, 15.12.2026).

export const MAIL = "crossmediaug@cross-media.tech"
export const BETREFF = "Anfrage über cross-media.tech"

// Ereignis, mit dem das Kreuz oben den Satz an den Schluss weitergibt.
export const SATZ_EREIGNIS = "cm:satz"
export type SatzDaten = { name: string; satz: string }

export function anfrageLink(daten?: SatzDaten) {
  const betreff = `?subject=${encodeURIComponent(BETREFF)}`
  if (!daten) return `mailto:${MAIL}${betreff}`
  const body =
    `Hallo Cross-Media,\n\nwir sind: ${daten.name}\nDiesen Satz wollen wir in Video, Website, App und Social bringen:\n„${daten.satz}“\n\n` +
    `Was wir uns dazu vorstellen:\n\n`
  return `mailto:${MAIL}${betreff}&body=${encodeURIComponent(body)}`
}
