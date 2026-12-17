import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site"
import { PROJECT_IDS } from "@/lib/projects"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    { url: SITE.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...PROJECT_IDS.map((id) => ({
      url: `${SITE.url}/projects/${id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
