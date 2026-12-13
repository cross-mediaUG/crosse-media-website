import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Cross-Media – Video, Websites und Apps aus dem Unterallgäu",
  description:
    "Cross-Media aus Fellheim im Unterallgäu schneidet Videos für Kampagnen, baut Websites und Apps und entwickelt Medienkonzepte.",

  verification: {
    google: "RO4tYi_CHxvnbb0Bc0b6w_1t0GjGYybOC5VaYF0S0sY",
  },

  // Neue Bildmarke (Vorschlag, braucht Thores Ok). Die alten Icons zeigten das Logo von v0.
  icons: {
    icon: [{ url: "/favicon-cm.svg", type: "image/svg+xml" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        {/* Schaltet die Bedienung des Schnittplatzes ein, bevor React lädt (ohne JS bleibt alles lesbar) */}
        <script>{"document.documentElement.classList.add('js')"}</script>
      </head>
      <body className={`font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
