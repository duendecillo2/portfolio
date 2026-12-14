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

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink antialiased">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <International />
      <Contact />
      <SiteFooter />
    </main>
  )
}
