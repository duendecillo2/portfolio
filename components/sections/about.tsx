"use client"

import { useLanguage, type Language } from "@/contexts/language-context"
import { Reveal, SectionHeading } from "@/components/ui/reveal"

const aboutContent: Record<
  Language,
  {
    label: string
    titleA: string
    titleB: string
    aside: string
    lede: string
    body: string
    principles: { index: string; title: string; text: string }[]
    facts: { label: string; value: string }[]
  }
> = {
  en: {
    label: "About",
    titleA: "I care about software that",
    titleB: "keeps its promises.",
    aside: "La Plata · UTC−3",
    lede: "Software engineer with more than 4 years building production software. I work across backend systems, REST APIs, data models and web interfaces — applying AI where it removes real operational work.",
    body: "Today I own services and automation end to end at Singular Innovation: LLM steps with functional prompts, confidence thresholds and human review routing that classify and route operational data automatically, cutting manual processing by 40%. My default mode is to understand the data and the failure paths first, make the boundaries explicit, and ship the smallest system that can be observed, tested and trusted in production.",
    principles: [
      {
        index: "A",
        title: "Model before code",
        text: "Data models, interfaces and failure paths decide more than the framework.",
      },
      {
        index: "B",
        title: "Humans where confidence drops",
        text: "AI steps get thresholds, review routing and deterministic paths back to people.",
      },
      {
        index: "C",
        title: "Own the whole path",
        text: "From requirements and schema to deploy, docs and the person on call.",
      },
    ],
    facts: [
      { label: "Role", value: "AI Engineer · Software Engineer" },
      { label: "Experience", value: "4+ years in production software" },
      { label: "Education", value: "B.Sc. Software Engineering · UES21" },
      { label: "Based in", value: "La Plata, Argentina · Remote (UTC−3)" },
    ],
  },
  es: {
    label: "Sobre mí",
    titleA: "Me importa el software que",
    titleB: "cumple su palabra.",
    aside: "La Plata · UTC−3",
    lede: "Ingeniero de software con más de 4 años construyendo software de producción. Trabajo entre sistemas backend, APIs REST, modelos de datos e interfaces web, aplicando IA donde elimina trabajo operativo real.",
    body: "Hoy me hago cargo de los servicios y la automatización de punta a punta en Singular Innovation: pasos con LLMs, prompts funcionales, umbrales de confianza y ruteo a revisión humana que clasifican y enrutan datos operacionales en automático, reduciendo el procesamiento manual en un 40%. Mi modo por defecto es entender primero los datos y los caminos de falla, hacer explícitos los límites y entregar el sistema más pequeño que se pueda observar, testear y confiar en producción.",
    principles: [
      {
        index: "A",
        title: "Modelar antes de programar",
        text: "Los modelos de datos, las interfaces y los caminos de falla deciden más que el framework.",
      },
      {
        index: "B",
        title: "Humanos donde baja la confianza",
        text: "Los pasos de IA tienen umbrales, ruteo a revisión y caminos deterministas hacia personas.",
      },
      {
        index: "C",
        title: "Responsabilidad de punta a punta",
        text: "De los requisitos y el esquema al deploy, la documentación y quien queda de guardia.",
      },
    ],
    facts: [
      { label: "Rol", value: "Ingeniero de IA · Ingeniero de Software" },
      { label: "Experiencia", value: "Más de 4 años en software de producción" },
      { label: "Formación", value: "Lic. en Ingeniería de Software · UES21" },
      { label: "Base", value: "La Plata, Argentina · Remoto (UTC−3)" },
    ],
  },
  pt: {
    label: "Sobre",
    titleA: "Gosto de software que",
    titleB: "cumpre o que promete.",
    aside: "La Plata · UTC−3",
    lede: "Engenheiro de software com mais de 4 anos construindo software de produção. Atuo entre sistemas backend, APIs REST, modelos de dados e interfaces web, aplicando IA onde ela elimina trabalho operacional real.",
    body: "Hoje cuido de serviços e automação de ponta a ponta na Singular Innovation: etapas com LLMs, prompts funcionais, limiares de confiança e roteamento para revisão humana que classificam e encaminham dados operacionais automaticamente, reduzindo o processamento manual em 40%. Meu modo padrão é entender primeiro os dados e os caminhos de falha, tornar os limites explícitos e entregar o menor sistema que possa ser observado, testado e confiável em produção.",
    principles: [
      {
        index: "A",
        title: "Modelar antes do código",
        text: "Modelos de dados, interfaces e caminhos de falha decidem mais do que o framework.",
      },
      {
        index: "B",
        title: "Humanos onde a confiança cai",
        text: "Etapas de IA têm limiares, roteamento de revisão e caminhos determinísticos para pessoas.",
      },
      {
        index: "C",
        title: "Assumir o caminho inteiro",
        text: "Dos requisitos e schema ao deploy, documentação e a pessoa de plantão.",
      },
    ],
    facts: [
      { label: "Papel", value: "Engenheiro de IA · Engenheiro de Software" },
      { label: "Experiência", value: "4+ anos em software de produção" },
      { label: "Formação", value: "B.Sc. Engenharia de Software · UES21" },
      { label: "Base", value: "La Plata, Argentina · Remoto (UTC−3)" },
    ],
  },
  ru: {
    label: "Обо мне",
    titleA: "Мне важен софт, который",
    titleB: "держит слово.",
    aside: "Ла-Плата · UTC−3",
    lede: "Software-инженер с более чем 4-летним опытом создания production-систем. Работаю с backend, REST API, моделями данных и веб-интерфейсами, применяя AI там, где он убирает реальную операционную работу.",
    body: "Сегодня я отвечаю за сервисы и автоматизацию end-to-end в Singular Innovation: LLM-шаги с функциональными промптами, порогами уверенности и маршрутизацией на человеческую проверку, которые автоматически классифицируют и направляют операционные данные, сокращая ручную обработку на 40%. Мой базовый подход — сначала понять данные и сценарии отказа, сделать границы явными и поставить минимальную систему, которую можно наблюдать, тестировать и доверять ей в production.",
    principles: [
      {
        index: "A",
        title: "Сначала модель",
        text: "Модели данных, интерфейсы и сценарии отказа решают больше, чем фреймворк.",
      },
      {
        index: "B",
        title: "Человек там, где падает уверенность",
        text: "У AI-шагов есть пороги, маршрутизация на проверку и детерминированный возврат к людям.",
      },
      {
        index: "C",
        title: "Отвечать за весь путь",
        text: "От требований и схемы до деплоя, документации и дежурного инженера.",
      },
    ],
    facts: [
      { label: "Роль", value: "AI-инженер · Software-инженер" },
      { label: "Опыт", value: "4+ года в production-разработке" },
      { label: "Образование", value: "B.Sc. Software Engineering · UES21" },
      { label: "Локация", value: "Ла-Плата, Аргентина · Удалённо (UTC−3)" },
    ],
  },
  zh: {
    label: "关于",
    titleA: "我在意能够",
    titleB: "信守承诺的软件。",
    aside: "拉普拉塔 · UTC−3",
    lede: "拥有 4 年以上生产级软件开发经验的软件工程师。工作横跨后端系统、REST API、数据模型与 Web 界面，并把 AI 用在真正减少运营工作的地方。",
    body: "目前在 Singular Innovation 端到端负责服务与自动化：设计带功能化提示词、置信度阈值与人工复核路由的 LLM 步骤，自动分类并分发运营数据，将人工处理量减少 40%。我的默认方式是先理解数据与失败路径，把边界写清楚，然后交付最小但可观测、可测试、可在生产中被信任的系统。",
    principles: [
      {
        index: "A",
        title: "先建模，再写代码",
        text: "数据模型、接口与失败路径，比框架选择决定更多事情。",
      },
      {
        index: "B",
        title: "置信度不足时交还给人",
        text: "AI 步骤配有阈值、复核路由与回到人工的确定性路径。",
      },
      {
        index: "C",
        title: "对完整链路负责",
        text: "从需求与数据模式，到部署、文档以及值班的人。",
      },
    ],
    facts: [
      { label: "角色", value: "AI 工程师 · 软件工程师" },
      { label: "经验", value: "4+ 年生产级软件开发" },
      { label: "教育", value: "软件工程学士 · UES21" },
      { label: "所在地", value: "阿根廷拉普拉塔 · 远程 (UTC−3)" },
    ],
  },
}

export function About() {
  const { language } = useLanguage()
  const content = aboutContent[language]

  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          index="01"
          label={content.label}
          aside={content.aside}
          title={
            <>
              {content.titleA} <em className="italic text-accent">{content.titleB}</em>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-16">
          <div className="col-span-12 lg:col-span-8 lg:pr-8">
            <Reveal>
              <p className="display-title max-w-3xl text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.12] text-ink">
                {content.lede}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-7 max-w-2xl text-[15px] leading-[1.75] text-ink-soft md:text-[17px]">
                {content.body}
              </p>
            </Reveal>

            <div className="mt-12 grid gap-8 border-t border-line pt-7 sm:grid-cols-3">
              {content.principles.map((principle, index) => (
                <Reveal key={principle.index} delay={0.06 * index}>
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-accent-ink">{principle.index}</span>
                    <h3 className="mt-3 font-sans text-base font-semibold tracking-tight text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{principle.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="col-span-12 lg:col-span-4 lg:border-l lg:border-line lg:pl-8" delay={0.12}>
            <dl>
              {content.facts.map((fact) => (
                <div key={fact.label} className="border-t border-line py-4 first:border-t-0 first:pt-0">
                  <dt className="eyebrow text-stone">{fact.label}</dt>
                  <dd className="mt-1.5 font-serif text-xl leading-snug text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
