"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Github, Play } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { baseProjects, projectsContent, type ProjectBase } from "@/data/showcase"
import { cn } from "@/lib/utils"
import { Reveal, SectionHeading } from "@/components/ui/reveal"

function ProjectMedia({
  project,
  title,
  index,
}: {
  project: ProjectBase
  title: string
  index: number
}) {
  const [imageIndex, setImageIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const images = project.images ?? []
  if (images.length === 0) return null

  const next = () => setImageIndex((value) => (value + 1) % images.length)
  const prev = () => setImageIndex((value) => (value - 1 + images.length) % images.length)
  const current = images[imageIndex]

  return (
    <figure>
      <div
        className={cn(
          "relative overflow-hidden border border-line-strong bg-paper-deep",
          project.imageFit === "contain" ? "aspect-[4/5]" : "aspect-[16/10]",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={current}
              alt={`${title} — visual ${imageIndex + 1}`}
              fill
              sizes="(min-width: 1024px) 34vw, (min-width: 768px) 42vw, 100vw"
              className={cn(
                "transition-transform duration-700 ease-out",
                project.imageFit === "contain"
                  ? "object-contain p-6 md:p-8"
                  : "object-cover object-top",
              )}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
        <span>
          Fig. {String(index + 1).padStart(2, "0")} — {String(imageIndex + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>
        {images.length > 1 ? (
          <span className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="inline-flex h-9 w-9 items-center justify-center border border-line text-sm transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="inline-flex h-9 w-9 items-center justify-center border border-line text-sm transition-colors hover:border-accent-ink hover:text-accent-ink"
            >
              →
            </button>
          </span>
        ) : null}
      </figcaption>
    </figure>
  )
}

export function Projects() {
  const { language } = useLanguage()
  const content = projectsContent[language]
  const projects = baseProjects.map((project) => ({
    ...project,
    ...content.items[project.id],
  }))
  const featured = projects.filter((project) => project.featured)
  const archive = projects.filter((project) => !project.featured)

  return (
    <section id="projects" className="scroll-mt-20 py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          index="03"
          label={content.label}
          aside="04 case studies"
          title={
            <>
              {content.titleA} <em className="italic text-accent">{content.titleB}</em>
            </>
          }
          subtitle={content.subtitle}
        />

        <div className="mt-12 md:mt-16">
          {featured.map((project, index) => {
            const reversed = index % 2 === 1
            const labels = content
            return (
              <article key={project.id} className="border-t border-line py-12 first:border-t-0 first:pt-0 md:py-20 md:first:pt-0">
                <div className="grid grid-cols-12 gap-x-4 gap-y-8">
                  <Reveal className="col-span-12 md:col-span-2" delay={0.04}>
                    <p className="flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
                      {project.year ? <span className="text-stone">/ {project.year}</span> : null}
                    </p>
                    <p className="mt-3 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-stone md:block">
                      Case study
                    </p>
                  </Reveal>

                  <Reveal
                    className={cn("col-span-12 md:col-span-6", reversed ? "md:order-3" : "md:order-2")}
                    delay={0.08}
                  >
                    <h3 className="display-title text-[clamp(2.1rem,4.2vw,3.9rem)] leading-[0.98] text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-soft md:text-base">
                      {project.description}
                    </p>

                    <div className="mt-7 border-t border-line pt-5">
                      <p className="eyebrow text-stone">{labels.contributionsLabel}</p>
                      <ul className="mt-4 space-y-3">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3 text-[13px] leading-relaxed text-ink-soft md:text-sm">
                            <span className="mt-[7px] h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 border-t border-line pt-4">
                      <p className="eyebrow text-stone">{labels.stackLabel}</p>
                      <p className="mt-2 font-mono text-[10px] uppercase leading-6 tracking-[0.1em] text-ink-soft">
                        {project.tags.join(" / ")}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.14em]">
                      {project.detailId ? (
                        <Link
                          href={`/projects/${project.detailId}`}
                          className="group inline-flex items-center gap-2 text-ink transition-colors hover:text-accent-ink"
                        >
                          {labels.caseStudy}
                          <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 text-ink transition-colors hover:text-accent-ink"
                        >
                          {labels.liveDemo}
                          <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent-ink"
                        >
                          <Github size={13} aria-hidden="true" />
                          {labels.viewCode}
                        </a>
                      ) : null}
                      {project.video ? (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent-ink"
                        >
                          <Play size={13} aria-hidden="true" />
                          {labels.watchDemo}
                        </a>
                      ) : null}
                    </div>
                  </Reveal>

                  <Reveal
                    className={cn(
                      "col-span-12 md:col-span-4",
                      reversed ? "md:order-2" : "md:order-3",
                    )}
                    delay={0.14}
                  >
                    <ProjectMedia project={project} title={project.title} index={index} />
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-10 border-t border-line pt-5 md:mt-14">
          <Reveal>
            <p className="eyebrow text-stone">{content.archiveTitle}</p>
          </Reveal>
          <div className="mt-4">
            {archive.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.04}>
                <article className="group grid grid-cols-12 gap-x-4 gap-y-4 border-b border-line py-6 transition-colors duration-300 hover:bg-paper-deep/50 md:py-7">
                  <div className="col-span-2 md:col-span-1">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-stone transition-colors group-hover:text-accent-ink-ink">
                      {String(featured.length + index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="col-span-10 md:col-span-4">
                    <h3 className="display-title text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.02] text-ink transition-transform duration-300 group-hover:translate-x-1">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-mono text-[10px] uppercase leading-5 tracking-[0.08em] text-stone">
                      {project.tags.join(" / ")}
                    </p>
                  </div>
                  <div className="col-span-10 col-start-3 md:col-span-5 md:col-start-auto">
                    <p className="text-sm leading-relaxed text-ink-soft">{project.description}</p>
                    <ul className="mt-3 space-y-1.5">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-soft/90">
                          <span className="mt-[7px] h-1 w-1 shrink-0 bg-accent/80" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-10 col-start-3 flex flex-wrap items-start gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] md:col-span-2 md:col-start-auto md:flex-col md:items-end">
                    {project.detailId ? (
                      <Link href={`/projects/${project.detailId}`} className="link-line text-ink">
                        {content.viewDetails}
                      </Link>
                    ) : null}
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                        {content.liveDemo}
                      </a>
                    ) : null}
                    {project.github ? (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                        {content.viewCode}
                      </a>
                    ) : null}
                    {project.video ? (
                      <a href={project.video} target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                        {content.watchDemo}
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
