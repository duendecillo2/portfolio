"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useLanguage, type Language } from "@/contexts/language-context"

const notFoundContent: Record<Language, { title: string; description: string; back: string }> = {
  en: {
    title: "Project not found",
    description: "The project you're looking for doesn't exist or has been removed.",
    back: "Back to projects",
  },
  es: {
    title: "Proyecto no encontrado",
    description: "El proyecto que estás buscando no existe o fue eliminado.",
    back: "Volver a proyectos",
  },
  pt: {
    title: "Projeto não encontrado",
    description: "O projeto que você procura não existe ou foi removido.",
    back: "Voltar aos projetos",
  },
  ru: {
    title: "Проект не найден",
    description: "Проект, который вы ищете, не существует или был удален.",
    back: "Назад к проектам",
  },
  zh: {
    title: "未找到项目",
    description: "你正在查找的项目不存在或已被移除。",
    back: "返回项目列表",
  },
}

export default function ProjectNotFound() {
  const { language } = useLanguage()
  const content = notFoundContent[language]

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6 text-ink">
      <div className="max-w-lg border-t border-line pt-6">
        <p className="eyebrow text-accent-ink">404 / Not found</p>
        <h1 className="display-title mt-4 text-5xl md:text-6xl">{content.title}</h1>
        <p className="mt-4 text-ink-soft">{content.description}</p>
        <Link href="/#projects" className="btn-primary mt-8">
          <ArrowLeft size={14} aria-hidden="true" />
          {content.back}
        </Link>
      </div>
    </div>
  )
}
