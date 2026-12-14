"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Check, Github, Linkedin } from "lucide-react"
import { useLanguage, type Language } from "@/contexts/language-context"
import { SITE } from "@/lib/site"
import { Reveal } from "@/components/ui/reveal"

const contactContent: Record<
  Language,
  {
    label: string
    titleA: string
    titleB: string
    availability: string
    subtitle: string
    emailCta: string
    copy: string
    copied: string
    linkedin: string
    github: string
    cv: string
  }
> = {
  en: {
    label: "Contact",
    titleA: "Have a hard problem",
    titleB: "worth solving?",
    availability: "Open to new opportunities",
    subtitle:
      "I'm open to new opportunities and select collaborations. Tell me what you're building, what's getting in the way, and what success looks like.",
    emailCta: "Send an email",
    copy: "Copy address",
    copied: "Copied",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Download CV",
  },
  es: {
    label: "Contacto",
    titleA: "¿Tenés un problema",
    titleB: "difícil entre manos?",
    availability: "Abierto a nuevas oportunidades",
    subtitle:
      "Estoy abierto a nuevas oportunidades y colaboraciones selectas. Contame qué estás construyendo, qué se interpone y cómo se ve el éxito.",
    emailCta: "Enviar un email",
    copy: "Copiar dirección",
    copied: "Copiado",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Descargar CV",
  },
  pt: {
    label: "Contato",
    titleA: "Tem um problema difícil",
    titleB: "para resolver?",
    availability: "Aberto a novas oportunidades",
    subtitle:
      "Estou aberto a novas oportunidades e colaborações selecionadas. Conte o que você está construindo, o que está no caminho e como é o sucesso.",
    emailCta: "Enviar email",
    copy: "Copiar endereço",
    copied: "Copiado",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Baixar CV",
  },
  ru: {
    label: "Контакты",
    titleA: "Есть сложная задача,",
    titleB: "которую стоит решить?",
    availability: "Открыт к новым возможностям",
    subtitle:
      "Я открыт к новым возможностям и избранным коллаборациям. Расскажите, что вы строите, что мешает и как выглядит успех.",
    emailCta: "Написать на email",
    copy: "Скопировать адрес",
    copied: "Скопировано",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Скачать CV",
  },
  zh: {
    label: "联系",
    titleA: "有一个值得解决的",
    titleB: "难题吗？",
    availability: "开放新的工作机会",
    subtitle:
      "我对新的机会与精选合作保持开放。告诉我你正在构建什么、遇到了什么阻碍，以及成功应该是什么样子。",
    emailCta: "发送邮件",
    copy: "复制邮箱",
    copied: "已复制",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "下载简历",
  },
}

export function Contact() {
  const { language } = useLanguage()
  const content = contactContent[language]
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const markCopied = () => {
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 2000)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      markCopied()
    } catch {
      const field = document.createElement("textarea")
      field.value = SITE.email
      field.setAttribute("readonly", "")
      field.style.position = "fixed"
      field.style.opacity = "0"
      document.body.appendChild(field)
      field.select()
      document.execCommand("copy")
      document.body.removeChild(field)
      markCopied()
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-ink py-20 text-paper md:py-28">
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-4 gap-y-8 border-t border-paper/20 pt-5">
          <Reveal className="col-span-12 md:col-span-3">
            <p className="eyebrow flex items-center gap-2 text-paper/[0.55]">
              <span className="text-accent">08</span>
              <span aria-hidden="true">/</span>
              <span>{content.label}</span>
            </p>
          </Reveal>

          <div className="col-span-12 md:col-span-9">
            <Reveal>
              <p className="eyebrow inline-flex items-center gap-2 text-paper/[0.65]">
                <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-soft" aria-hidden="true" />
                {content.availability}
              </p>
              <h2 className="display-title mt-6 text-[clamp(3rem,7vw,6.6rem)] leading-[0.93] text-paper">
                {content.titleA} <em className="italic text-accent">{content.titleB}</em>
              </h2>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-paper/70 md:text-lg">
                {content.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 border-t border-paper/20 pt-6 md:mt-14">
                <a
                  href={`mailto:${SITE.email}`}
                  className="group inline-flex max-w-full items-center gap-3 break-all font-serif text-[clamp(1.7rem,4.8vw,4.1rem)] leading-none text-paper transition-colors duration-200 hover:text-accent-ink"
                >
                  {SITE.email}
                  <ArrowUpRight
                    className="hidden h-[0.65em] w-[0.65em] shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block"
                    strokeWidth={1.2}
                    aria-hidden="true"
                  />
                </a>

                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 font-mono text-[10px] uppercase tracking-[0.14em]">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex h-11 items-center gap-2 border border-paper bg-paper px-4 text-ink transition-colors hover:border-accent-hover hover:bg-accent-hover hover:text-white"
                  >
                    {content.emailCta}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex h-11 items-center gap-2 border border-paper/30 px-4 text-paper transition-colors hover:border-paper hover:bg-paper/10"
                  >
                    {copied ? <Check size={14} aria-hidden="true" /> : null}
                    {copied ? content.copied : content.copy}
                  </button>
                  <span className="hidden h-6 w-px bg-paper/[0.15] sm:block" aria-hidden="true" />
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-paper/75 transition-colors hover:text-accent"
                  >
                    <Linkedin size={13} aria-hidden="true" />
                    {content.linkedin}
                  </a>
                  <a
                    href={SITE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-paper/75 transition-colors hover:text-accent"
                  >
                    <Github size={13} aria-hidden="true" />
                    {content.github}
                  </a>
                  <Link
                    href={SITE.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-paper/75 transition-colors hover:text-accent"
                  >
                    {content.cv}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
