import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProjectDetail } from "@/components/project-detail"
import { PROJECT_IDS, PROJECT_META, getProjectMeta } from "@/lib/projects"
import { SITE } from "@/lib/site"
import { JsonLd, projectJsonLd } from "@/lib/structured-data"

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECT_IDS.map((id) => ({ id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = getProjectMeta(id)

  if (!project) {
    return {}
  }

  const canonical = `${SITE.url}/projects/${id}`
  const socialTitle = `${project.title} — ${SITE.name}`

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: SITE.name,
      title: socialTitle,
      description: project.description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: project.description,
      images: ["/og-image.png"],
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = PROJECT_META[id]

  if (!project) {
    notFound()
  }

  return (
    <>
      <JsonLd data={projectJsonLd(id, project)} />
      <ProjectDetail projectId={id} />
    </>
  )
}
