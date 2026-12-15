import type { MetadataRoute } from "next"

const siteUrl = "https://portfolio-martin-canguillen.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const projects = [
    "rentchain",
    "nor-dental-pilar",
    "mundo-figus-store",
    "mundo-app",
    "auction-website",
    "ticket-system",
  ]

  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((id) => ({
      url: `${siteUrl}/projects/${id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
