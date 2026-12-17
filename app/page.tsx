import type { Metadata } from "next"
import { SITE } from "@/lib/site"
import { homeJsonLd, JsonLd } from "@/lib/structured-data"
import { Navbar } from "@/components/ui/navbar"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Projects } from "@/components/sections/projects"
import { Experience } from "@/components/sections/experience"
import { Education } from "@/components/sections/education"
import { Certifications } from "@/components/sections/certifications"
import { International } from "@/components/sections/international"
import { Contact } from "@/components/sections/contact"
import { SiteFooter } from "@/components/sections/site-footer"

export const metadata: Metadata = {
  alternates: {
    canonical: SITE.url,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <JsonLd data={homeJsonLd()} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <International />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
