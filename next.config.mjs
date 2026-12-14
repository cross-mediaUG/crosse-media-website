/** @type {import('next').NextConfig} */
const nextConfig = {
  // ZWINGEND: Erzeugt den 'out' Ordner für normales Webhosting
  output: 'export',
  trailingSlash: true,
  // Nur für Vorschauen (Workflow vorschau.yml): Seite liegt dann unter /vorschau/<branch>/
  basePath: process.env.NEXT_BASE_PATH || undefined,
  // Für Pfade zu Dateien aus public/ (Fotos, Favicon), damit sie auch in der Vorschau stimmen
  env: { NEXT_PUBLIC_BASE_PATH: process.env.NEXT_BASE_PATH || "" },
  // WICHTIG: Verhindert Fehler bei Bildern, da dein Server keine 
  // automatische Bildoptimierung wie Vercel hat
  images: {
    unoptimized: true,
  },

}

export default nextConfig
