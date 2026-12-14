"use client"

import { useLanguage, type Language } from "@/contexts/language-context"
import { SITE } from "@/lib/site"

const footerContent: Record<Language, { note: string; local: string }> = {
  en: { note: "Designed & built with Next.js, Tailwind and restraint.", local: "La Plata, AR — UTC−3" },
  es: { note: "Diseñado y construido con Next.js, Tailwind y criterio.", local: "La Plata, AR — UTC−3" },
  pt: { note: "Desenhado e construído com Next.js, Tailwind e critério.", local: "La Plata, AR — UTC−3" },
  ru: { note: "Спроектировано и собрано на Next.js, Tailwind и внимании к деталям.", local: "Ла-Плата, AR — UTC−3" },
  zh: { note: "以 Next.js、Tailwind 与克制完成设计与开发。", local: "拉普拉塔，AR — UTC−3" },
}

export function SiteFooter() {
  const { language } = useLanguage()
  const content = footerContent[language]

  return (
    <footer className="border-t border-paper/[0.12] bg-ink py-6 text-paper/[0.55]">
      <div className="shell flex flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <p className="hidden md:block">{content.note}</p>
        <div className="flex items-center gap-4">
          <span>{content.local}</span>
          <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-paper">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
