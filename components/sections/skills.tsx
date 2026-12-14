"use client"

import { useLanguage, type Language } from "@/contexts/language-context"
import { Reveal, SectionHeading } from "@/components/ui/reveal"

type CategoryKey = "backend" | "frontend" | "data" | "devops" | "ai" | "tools"

const categoryOrder: CategoryKey[] = ["backend", "frontend", "data", "devops", "ai", "tools"]

const skillLists: Record<CategoryKey, string[]> = {
  backend: [
    "Django",
    "NestJS",
    "Node.js",
    "FastAPI",
    "REST APIs",
    "Webhooks",
    "Microservices",
    "GraphQL",
  ],
  frontend: ["React", "Next.js", "Vue.js", "TypeScript", "TailwindCSS", "Material UI", "Framer Motion", "HTML/CSS"],
  data: [
    "PostgreSQL",
    "Redis",
    "Graph Models",
    "MongoDB",
    "Vector DBs",
    "ETL Pipelines",
    "Pandas",
    "Data Validation",
    "Excel / Power BI",
  ],
  devops: ["Docker", "AWS", "GitHub Actions", "CI/CD", "Linux", "Nginx", "PyTest", "Jest"],
  ai: [
    "LLM Integration",
    "RAG Architectures",
    "AI Agents",
    "Prompt Engineering",
    "Human-in-the-Loop",
    "OpenAI / Anthropic APIs",
    "Local AI Models",
  ],
  tools: ["n8n", "Make", "Airtable", "Git", "Cursor", "Copilot", "Claude Code", "Aiken", "Plutus V3", "MeshJS"],
}

const skillsContent: Record<
  Language,
  {
    label: string
    titleA: string
    titleB: string
    subtitle: string
    languagesLabel: string
    languages: string
    titles: Record<CategoryKey, string>
    foundationsTitle: string
    foundations: { title: string; items: string[] }[]
  }
> = {
  en: {
    label: "Expertise",
    titleA: "A toolkit for",
    titleB: "shipping systems.",
    subtitle:
      "Technologies I use in production, grouped by the problems they solve — not a wall of logos.",
    languagesLabel: "Languages",
    languages: "Python · TypeScript · JavaScript · SQL · Bash · C · C# · C++",
    titles: {
      backend: "Backend Engineering",
      frontend: "Frontend Engineering",
      data: "Databases & Messaging",
      devops: "Infrastructure & DevOps",
      ai: "AI Engineering",
      tools: "Tools & Workflow",
    },
    foundationsTitle: "Foundations beyond code",
    foundations: [
      {
        title: "Electronics",
        items: ["Arduino", "Raspberry Pi", "Residential Electrical Systems", "General Circuit Analysis"],
      },
      {
        title: "Mathematics & Science",
        items: ["Advanced Mathematics", "Probability & Statistics", "Linear Algebra", "Physics"],
      },
      {
        title: "Social Sciences, Economics & Finance",
        items: ["Sociology", "Economics", "Finance"],
      },
    ],
  },
  es: {
    label: "Experiencia técnica",
    titleA: "Un toolkit para",
    titleB: "llevar sistemas a producción.",
    subtitle:
      "Tecnologías que uso en producción, agrupadas por el problema que resuelven, no como una pared de logos.",
    languagesLabel: "Lenguajes",
    languages: "Python · TypeScript · JavaScript · SQL · Bash · C · C# · C++",
    titles: {
      backend: "Ingeniería Backend",
      frontend: "Ingeniería Frontend",
      data: "Bases de Datos y Mensajería",
      devops: "Infraestructura y DevOps",
      ai: "Ingeniería de IA",
      tools: "Herramientas y Workflow",
    },
    foundationsTitle: "Fundamentos más allá del código",
    foundations: [
      {
        title: "Electrónica",
        items: ["Arduino", "Raspberry Pi", "Electricidad doméstica", "Circuitos eléctricos en general"],
      },
      {
        title: "Matemáticas y Ciencias",
        items: ["Matemáticas avanzadas", "Probabilidad y estadística", "Álgebra lineal", "Física"],
      },
      {
        title: "Ciencias Sociales, Economía y Finanzas",
        items: ["Sociología", "Economía", "Finanzas"],
      },
    ],
  },
  pt: {
    label: "Expertise",
    titleA: "Um toolkit para",
    titleB: "levar sistemas à produção.",
    subtitle:
      "Tecnologias que uso em produção, agrupadas pelos problemas que resolvem — não uma parede de logos.",
    languagesLabel: "Linguagens",
    languages: "Python · TypeScript · JavaScript · SQL · Bash · C · C# · C++",
    titles: {
      backend: "Engenharia Backend",
      frontend: "Engenharia Frontend",
      data: "Bancos de Dados e Mensageria",
      devops: "Infraestrutura e DevOps",
      ai: "Engenharia de IA",
      tools: "Ferramentas e Workflow",
    },
    foundationsTitle: "Fundamentos além do código",
    foundations: [
      {
        title: "Eletrônica",
        items: ["Arduino", "Raspberry Pi", "Eletricidade residencial", "Circuitos elétricos em geral"],
      },
      {
        title: "Matemática e Ciências",
        items: ["Matemática avançada", "Probabilidade e estatística", "Álgebra linear", "Física"],
      },
      {
        title: "Ciências Sociais, Economia e Finanças",
        items: ["Sociologia", "Economia", "Finanças"],
      },
    ],
  },
  ru: {
    label: "Экспертиза",
    titleA: "Инструментарий, чтобы",
    titleB: "доводить системы до production.",
    subtitle:
      "Технологии, которые я использую в production, сгруппированные по задачам, которые они решают, а не стена логотипов.",
    languagesLabel: "Языки",
    languages: "Python · TypeScript · JavaScript · SQL · Bash · C · C# · C++",
    titles: {
      backend: "Backend-инженерия",
      frontend: "Frontend-инженерия",
      data: "Базы данных и обмен сообщениями",
      devops: "Инфраструктура и DevOps",
      ai: "AI-инженерия",
      tools: "Инструменты и workflow",
    },
    foundationsTitle: "Фундамент за пределами кода",
    foundations: [
      {
        title: "Электроника",
        items: ["Arduino", "Raspberry Pi", "Бытовая электрика", "Общий анализ электрических цепей"],
      },
      {
        title: "Математика и наука",
        items: ["Продвинутая математика", "Теория вероятностей и статистика", "Линейная алгебра", "Физика"],
      },
      {
        title: "Социология, экономика и финансы",
        items: ["Социология", "Экономика", "Финансы"],
      },
    ],
  },
  zh: {
    label: "技术专长",
    titleA: "把系统",
    titleB: "送上生产环境的工具箱。",
    subtitle: "我在生产环境中使用的技术，按它们解决的问题分组，而不是一面 logo 墙。",
    languagesLabel: "语言",
    languages: "Python · TypeScript · JavaScript · SQL · Bash · C · C# · C++",
    titles: {
      backend: "后端工程",
      frontend: "前端工程",
      data: "数据库与消息",
      devops: "基础设施与 DevOps",
      ai: "AI 工程",
      tools: "工具与工作流",
    },
    foundationsTitle: "代码之外的根基",
    foundations: [
      {
        title: "电子技术",
        items: ["Arduino", "Raspberry Pi", "家庭电气系统", "通用电路分析"],
      },
      {
        title: "数学与科学",
        items: ["高等数学", "概率与统计", "线性代数", "物理"],
      },
      {
        title: "社会学、经济学与金融",
        items: ["社会学", "经济学", "金融"],
      },
    ],
  },
}

export function Skills() {
  const { language } = useLanguage()
  const content = skillsContent[language]

  return (
    <section id="skills" className="scroll-mt-20 border-t border-line bg-paper-deep/[0.45] py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          index="02"
          label={content.label}
          aside="06 core areas + foundations"
          title={
            <>
              {content.titleA} <em className="italic text-accent">{content.titleB}</em>
            </>
          }
          subtitle={content.subtitle}
        />

        <Reveal className="mt-10 flex flex-col gap-2 border-y border-line py-4 font-mono text-[11px] uppercase tracking-[0.12em] sm:flex-row sm:items-baseline sm:gap-6 md:mt-14">
          <span className="eyebrow shrink-0 text-stone">{content.languagesLabel}</span>
          <span className="text-ink-soft">{content.languages}</span>
        </Reveal>

        <div>
          {categoryOrder.map((key, index) => (
            <Reveal key={key} delay={index * 0.04}>
              <div className="group grid grid-cols-12 gap-x-4 gap-y-3 border-b border-line py-7 transition-colors duration-300 hover:bg-paper/70 md:py-9">
                <div className="col-span-2 md:col-span-1">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-stone transition-colors group-hover:text-accent-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="col-span-10 md:col-span-4">
                  <h3 className="display-title text-[clamp(1.65rem,2.5vw,2.4rem)] leading-[1.02] text-ink transition-transform duration-300 group-hover:translate-x-1">
                    {content.titles[key]}
                  </h3>
                </div>
                <div className="col-span-12 md:col-span-7">
                  <ul className="flex flex-wrap items-baseline gap-x-0 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft">
                    {skillLists[key].map((skill, skillIndex) => (
                      <li key={skill} className="flex items-baseline">
                        <span>{skill}</span>
                        {skillIndex < skillLists[key].length - 1 ? (
                          <span aria-hidden="true" className="mx-3 text-line-strong">
                            /
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 md:mt-16">
          <p className="eyebrow mb-6 text-stone">{content.foundationsTitle}</p>
          <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-3">
            {content.foundations.map((foundation) => (
              <div key={foundation.title}>
                <h4 className="font-serif text-xl leading-tight text-ink">{foundation.title}</h4>
                <p className="mt-2 font-mono text-[11px] uppercase leading-6 tracking-[0.08em] text-ink-soft">
                  {foundation.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
