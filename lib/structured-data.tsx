import { SITE } from "@/lib/site"
import type { ProjectMeta } from "@/lib/projects"
import { getProjectMeta } from "@/lib/projects"

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

const SITE_URL = SITE.url

export function homeJsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/me.jpeg`,
    jobTitle: "AI Engineer · Software Engineer",
    description:
      "AI and software engineer building production-grade backend systems, LLM-powered workflows and thoughtful interfaces.",
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "La Plata",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
    sameAs: [SITE.linkedin, SITE.github],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Universidad Empresarial Siglo 21",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Universidad Tecnológica Nacional",
      },
    ],
    knowsAbout: [
      "AI Engineering",
      "Software Engineering",
      "Backend Systems",
      "REST APIs",
      "LLM Workflows",
      "NestJS",
      "Django",
      "TypeScript",
      "Python",
      "Cardano",
      "Aiken",
    ],
    knowsLanguage: [
      { "@type": "Language", name: "Spanish" },
      { "@type": "Language", name: "English" },
      { "@type": "Language", name: "Portuguese" },
    ],
  }

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Juan Martin Canguillen — AI & Software Engineer",
    description:
      "Portfolio of Juan Martin Canguillen, an AI and software engineer building production-grade backend systems, LLM-powered workflows and thoughtful interfaces.",
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#person` },
  }

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: `${SITE_URL}/`,
    name: "Juan Martin Canguillen — AI & Software Engineer",
    description:
      "Portfolio and professional profile of Juan Martin Canguillen, AI and software engineer.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#person` },
    inLanguage: "en",
  }

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage],
  }
}

export function projectJsonLd(id: string, project: ProjectMeta) {
  const pageUrl = `${SITE_URL}/projects/${id}`
  const pageName = `${project.title} — Juan Martin Canguillen`

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageName,
        description: project.description,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "Juan Martin Canguillen — AI & Software Engineer",
        },
        about: { "@id": `${pageUrl}#work` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.title,
        description: project.description,
        url: pageUrl,
        creator: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: SITE.name,
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
    ],
  }
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  )
}

export function getProjectJsonLd(id: string) {
  const project = getProjectMeta(id)
  return project ? projectJsonLd(id, project) : null
}
