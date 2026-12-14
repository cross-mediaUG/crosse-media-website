import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

// Schriften liegen lokal (Fontsource, OFL). Kein Abruf bei Google oder anderen Dritten.
const unbounded = localFont({
  src: "./fonts/unbounded-vf.woff2",
  variable: "--f-anzeige",
  weight: "200 900",
  display: "swap",
})
const manrope = localFont({
  src: "./fonts/manrope-vf.woff2",
  variable: "--f-text",
  weight: "200 800",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Cross-Media · Video, Websites und Apps aus Fellheim",
  description:
    "Cross-Media aus Fellheim im Unterallgäu: Kampagnenvideos, Websites, Apps und Medienkonzepte. Eine Botschaft, jedes Medium, ein Ansprechpartner.",
  metadataBase: new URL("https://www.cross-media.tech"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: "Cross-Media",
    title: "Cross-Media · Video, Websites und Apps aus Fellheim",
    description: "Ein Satz, vier Medien: Video, Website, App und Beitrag aus einer Hand. Cross-Media aus Fellheim im Unterallgäu.",
    images: [{ url: "/og-cross-media.jpg", width: 1200, height: 630, alt: "Cross-Media: ein Satz in vier Medien" }],
  },
  verification: {
    google: "RO4tYi_CHxvnbb0Bc0b6w_1t0GjGYybOC5VaYF0S0sY",
  },
  icons: {
    icon: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon-cm.svg`, type: "image/svg+xml" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${unbounded.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
