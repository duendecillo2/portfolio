"use client"

import { useEffect, useState } from "react"
import { useParams, notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useProjects } from "@/data/projects"
import ImageCarousel from "@/components/ui/image-carousel"
import YouTubeVideo from "@/components/ui/youtube-video"
import { Navbar } from "@/components/ui/navbar"

export default function ProjectPage() {
  const params = useParams()
  const { t, language } = useLanguage()
  const projects = useProjects()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const projectId = params.id as string
  const project = projects.find((p) => p.id === projectId)

  if (!project && mounted) {
    notFound()
  }

  if (!mounted || !project) {
    const loadingText =
      language === "es"
        ? "Cargando proyecto..."
        : language === "pt"
          ? "Carregando projeto..."
          : language === "ru"
            ? "Загрузка проекта..."
            : language === "zh"
              ? "正在加载项目..."
              : "Loading project..."

    return (
      <div className="min-h-screen bg-paper text-ink">
        <Navbar />
        <div className="shell flex items-center justify-center pt-32">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">{loadingText}</div>
        </div>
      </div>
    )
  }

  const allImages = project.imageSrc
    ? [project.imageSrc, ...project.images.filter((img) => img !== project.imageSrc)]
    : project.images

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main className="shell pb-24 pt-28 md:pt-32">
        <Link
          href="/#projects"
          className="link-line mb-10 font-mono text-[10px] uppercase tracking-[0.14em] text-stone hover:text-accent-ink"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{t("projects.backToProjects")}</span>
        </Link>

        <header className="grid grid-cols-12 gap-x-4 gap-y-6 border-b border-line pb-8">
          <div className="col-span-12">
            <h1 className="display-title max-w-5xl text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.94] text-ink">
              {project.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              <span>{project.date}</span>
              {project.demoUrl && project.demoUrl !== "#" ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent-ink"
                >
                  {t("projects.liveDemo")}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ) : null}
              {project.codeUrl && project.codeUrl !== "#" ? (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent-ink"
                >
                  <Github size={13} aria-hidden="true" />
                  {t("projects.viewCode")}
                </a>
              ) : null}
            </div>
          </div>
        </header>

        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-14">
          <div className="col-span-12 space-y-10 lg:col-span-7 lg:sticky lg:top-24 lg:self-start">
            <section>
              <h2 className="eyebrow mb-4 text-stone">{t("projects.projectGallery")}</h2>
              <ImageCarousel images={allImages} alt={project.title} aspect={project.imageAspect} />
            </section>

            {project.videoId ? (
              <section>
                <h2 className="eyebrow mb-4 text-stone">{t("projects.demoVideo")}</h2>
                <YouTubeVideo videoId={project.videoId} title={`${project.title} - Demo`} />
              </section>
            ) : null}
          </div>

          <div className="col-span-12 space-y-10 lg:col-span-5 lg:border-l lg:border-line lg:pl-8">
            <section className="border-t border-line pt-5">
              <h2 className="eyebrow mb-5 text-stone">{t("projects.description")}</h2>
              <div className="space-y-5 text-[15px] leading-[1.75] text-ink-soft">
                {(project.longDescription || project.description).split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="border-t border-line pt-5">
              <h2 className="eyebrow mb-4 text-stone">{t("projects.technologies")}</h2>
              <p className="font-mono text-[11px] uppercase leading-7 tracking-[0.1em] text-ink-soft">
                {project.techStack.join(" / ")}
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
