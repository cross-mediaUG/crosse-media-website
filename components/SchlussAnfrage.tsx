"use client"

// Der Satz von oben kommt unten wieder (Vorschlag „bewegung“, 15.12.2026): Wer im Kreuz einen eigenen Satz
// eingegeben oder gewählt hat, sieht ihn hier noch einmal, und die Mail nimmt ihn mit. Sonst der normale Mail-Knopf.

import { useEffect, useState } from "react"
import { anfrageLink, MAIL, SATZ_EREIGNIS, type SatzDaten } from "@/lib/anfrage"

export default function SchlussAnfrage() {
  const [daten, setDaten] = useState<SatzDaten | null>(null)

  useEffect(() => {
    const neu = (e: Event) => setDaten((e as CustomEvent<SatzDaten>).detail)
    window.addEventListener(SATZ_EREIGNIS, neu)
    return () => window.removeEventListener(SATZ_EREIGNIS, neu)
  }, [])

  return (
    <>
      {daten && (
        <figure className="schluss__satz">
          <blockquote key={daten.satz}>„{daten.satz}“</blockquote>
          <figcaption>
            {daten.name === "Dein Betrieb" ? "Euer Satz von oben." : `Euer Satz von oben, ${daten.name}.`} Er kommt mit
            in die Mail.
          </figcaption>
        </figure>
      )}
      <div className="schluss__knoepfe">
        <a className="knopf" href={anfrageLink(daten ?? undefined)}>
          Mail an {MAIL}
        </a>
      </div>
    </>
  )
}
