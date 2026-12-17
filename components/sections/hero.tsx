"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { useLanguage, type Language } from "@/contexts/language-context"
import { SITE } from "@/lib/site"

const heroContent: Record<
  Language,
  {
    role: string
    availability: string
    positioning: string
    emphasis: string
    suffix: string
    paragraph: string
    primaryCta: string
    secondaryCta: string
    figureCaption: string
    facts: { label: string; value: string }[]
  }
> = {
  en: {
    role: "AI Engineer · Software Engineer",
    availability: "Available for select opportunities",
    positioning: "Software that",
    emphasis: "holds up",
    suffix: "in production.",
    paragraph:
      "I build production software end to end — backend systems, REST APIs, LLM-powered workflows and the interfaces around them. I care about clear boundaries, observable systems and shipping things that keep working after the demo.",
    primaryCta: "Selected work",
    secondaryCta: "Download CV",
    figureCaption: "Fig. 01 — Juan Martin Canguillen, La Plata, Argentina",
    facts: [
      { label: "Currently", value: "AI Engineer at Singular Innovation" },
      { label: "Experience", value: "4+ years building production software" },
      { label: "Core focus", value: "Backend · AI · Automation" },
      { label: "Languages", value: "ES native · EN C2 · PT A2" },
    ],
  },
  es: {
    role: "Ingeniero de IA · Ingeniero de Software",
    availability: "Disponible para oportunidades selectas",
    positioning: "Software que",
    emphasis: "aguanta",
    suffix: "en producción.",
    paragraph:
      "Construyo software de producción de punta a punta: sistemas backend, APIs REST, workflows potenciados con LLMs y las interfaces que los rodean. Me importan los límites claros, los sistemas observables y entregar cosas que siguen funcionando después de la demo.",
    primaryCta: "Proyectos",
    secondaryCta: "Descargar CV",
    figureCaption: "Fig. 01 — Juan Martin Canguillen, La Plata, Argentina",
    facts: [
      { label: "Actualmente", value: "Ingeniero de IA en Singular Innovation" },
      { label: "Experiencia", value: "Más de 4 años en software de producción" },
      { label: "Foco", value: "Backend · IA · Automatización" },
      { label: "Idiomas", value: "ES nativo · EN C2 · PT A2" },
    ],
  },
  pt: {
    role: "Engenheiro de IA · Engenheiro de Software",
    availability: "Disponível para oportunidades selecionadas",
    positioning: "Software que",
    emphasis: "aguenta",
    suffix: "em produção.",
    paragraph:
      "Construo software de produção de ponta a ponta — sistemas backend, APIs REST, workflows com LLMs e as interfaces ao redor deles. Valorizo fronteiras claras, sistemas observáveis e entregas que continuam funcionando depois da demo.",
    primaryCta: "Projetos",
    secondaryCta: "Baixar CV",
    figureCaption: "Fig. 01 — Juan Martin Canguillen, La Plata, Argentina",
    facts: [
      { label: "Atualmente", value: "Engenheiro de IA na Singular Innovation" },
      { label: "Experiência", value: "4+ anos construindo software de produção" },
      { label: "Foco", value: "Backend · IA · Automação" },
      { label: "Idiomas", value: "ES nativo · EN C2 · PT A2" },
    ],
  },
  ru: {
    role: "AI-инженер · Software-инженер",
    availability: "Открыт к избранным предложениям",
    positioning: "Софт, который",
    emphasis: "выдерживает",
    suffix: "production.",
    paragraph:
      "Создаю production-софт end-to-end: backend-системы, REST API, LLM-workflows и интерфейсы вокруг них. Мне важны ясные границы, наблюдаемые системы и результат, который продолжает работать после демо.",
    primaryCta: "Проекты",
    secondaryCta: "Скачать CV",
    figureCaption: "Fig. 01 — Juan Martin Canguillen, Ла-Плата, Аргентина",
    facts: [
      { label: "Сейчас", value: "AI-инженер в Singular Innovation" },
      { label: "Опыт", value: "4+ года в production-разработке" },
      { label: "Фокус", value: "Backend · AI · Автоматизация" },
      { label: "Языки", value: "ES родной · EN C2 · PT A2" },
    ],
  },
  zh: {
    role: "AI 工程师 · 软件工程师",
    availability: "可接受精选机会",
    positioning: "经得起",
    emphasis: "生产考验",
    suffix: "",
    paragraph:
      "我端到端构建生产级软件：后端系统、REST API、基于 LLM 的工作流，以及围绕它们的界面。我在意清晰的边界、可观测的系统，以及演示结束后依然稳定运行的交付物。",
    primaryCta: "精选项目",
    secondaryCta: "下载简历",
    figureCaption: "Fig. 01 — Juan Martin Canguillen，阿根廷拉普拉塔",
    facts: [
      { label: "目前", value: "Singular Innovation AI 工程师" },
      { label: "经验", value: "4+ 年生产级软件开发" },
      { label: "核心方向", value: "后端 · AI · 自动化" },
      { label: "语言", value: "ES 母语 · EN C2 · PT A2" },
    ],
  },
}

export function Hero() {
  const { language } = useLanguage()
  const content = heroContent[language]
  const reduceMotion = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section className="relative overflow-hidden pt-16">
      <div className="shell">
        <div className="flex items-center justify-between gap-4 border-b border-line py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
          <span>Portfolio — Vol. 2026</span>
          <span className="hidden sm:inline">La Plata, Argentina · Remote · UTC−3</span>
          <span className="sm:hidden">La Plata, AR · UTC−3</span>
        </div>

        <div className="grid grid-cols-12 gap-x-4 pb-10 pt-8 md:pb-14 md:pt-12">
          <div className="col-span-12 lg:col-span-7 lg:pr-10">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <p className="eyebrow flex items-center gap-2 text-ink-soft">
                <span className="inline-block h-px w-6 bg-accent" aria-hidden="true" />
                {content.role}
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-soft" aria-hidden="true" />
                {content.availability}
              </span>
            </motion.div>

            <h1 className="display-title mt-7 text-[clamp(4rem,10.2vw,9.5rem)] text-ink">
              <motion.span
                className="block"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease }}
              >
                Juan Martin
              </motion.span>{" "}
              <motion.span
                className="block italic text-accent"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease }}
              >
                Canguillen
              </motion.span>
            </h1>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease }}
              className="mt-8 border-t border-line pt-6"
            >
              <p className="display-title max-w-2xl text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.05] text-ink">
                {content.positioning} <em className="italic text-accent">{content.emphasis}</em>{content.suffix ? ` ${content.suffix}` : ""}
              </p>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft md:text-base">
                {content.paragraph}
              </p>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="#projects" className="btn-primary">
                {content.primaryCta}
                <ArrowDownRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <Link href={SITE.cv} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                {content.secondaryCta}
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <Link
                href={`mailto:${SITE.email}`}
                className="link-line ml-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"
              >
                {SITE.email}
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease }}
            className="col-span-12 mt-12 lg:col-span-5 lg:mt-0 lg:flex lg:flex-col lg:justify-end"
          >
            <figure className="relative ml-auto w-full max-w-[520px]">
              <div className="relative aspect-square overflow-hidden border border-line-strong bg-ink">
                <Image
                  src="/images/me.jpeg"
                  alt="Portrait of Juan Martin Canguillen"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover grayscale contrast-[1.06] transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3 flex items-start justify-between gap-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                <span>{content.figureCaption}</span>
                <span className="shrink-0 text-accent-ink">34.92°S / 57.95°W</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {content.facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`px-0 py-5 sm:px-5 lg:px-6 ${
                index > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : ""
              } ${index === 1 ? "sm:border-l-0 lg:border-l" : ""} ${index === 2 ? "sm:border-t lg:border-t-0" : ""} ${index === 3 ? "sm:border-t sm:border-l lg:border-t-0" : ""} ${index === 0 ? "sm:pl-0" : ""}`}
            >
              <dt className="eyebrow text-stone">{fact.label}</dt>
              <dd className="mt-1.5 font-serif text-xl leading-tight text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
