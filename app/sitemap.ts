import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.cross-media.tech/", changeFrequency: "monthly", priority: 1 },
    { url: "https://www.cross-media.tech/impressum/", changeFrequency: "yearly", priority: 0.3 },
  ]
}
