"use client";

import { useLanguage, type Language } from "@/contexts/language-context";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

const internationalContent: Record<
  Language,
  {
    titleStart: string
    titleAccent: string
    subtitle: string
    languagesTitle: string
    spanish: string
    english: string
    portuguese: string
    spanishLevel: string
    englishLevel: string
    portugueseLevel: string
    adaptabilityTitle: string
    adaptabilityDescription: string
    workTravelTitle: string
    job1Title: string
    job1Place: string
    job1Period: string
    job1Description: string
    job1Badge1: string
    job1Badge2: string
    job2Title: string
    job2Place: string
    job2Period: string
    job2Description: string
    job2Badge1: string
    job2Badge2: string
  }
> = {
  en: {
    titleStart: "Global",
    titleAccent: "Mindset",
    subtitle: "My international experience and multilingual proficiency enable me to seamlessly integrate into diverse, global engineering teams.",
    languagesTitle: "Languages",
    spanish: "Spanish",
    english: "English",
    portuguese: "Portuguese",
    spanishLevel: "Native",
    englishLevel: "Advanced (C2)",
    portugueseLevel: "Basic (A2)",
    adaptabilityTitle: "Cultural Adaptability",
    adaptabilityDescription:
      "Proven ability to thrive in fast-paced international environments in the US, handling diverse customer interactions with resilience.",
    workTravelTitle: "Work & Travel USA Experience",
    job1Title: "Beach Attendant",
    job1Place: "1 Hotels | Miami, FL",
    job1Period: "Dec 2024 - Mar 2025",
    job1Description:
      "Provided premium service in a high-end hospitality environment. Refined English communication skills through constant interaction with international guests and effectively solving on-site issues.",
    job1Badge1: "Customer Service",
    job1Badge2: "English Fluency",
    job2Title: "Beach Attendant & Cashier",
    job2Place: "Boucher Brothers Management | Miami Beach, FL",
    job2Period: "Dec 2023 - Mar 2024",
    job2Description:
      "Handled fast-paced transactions and logistics in a high-volume tourist area. Developed situational leadership and cash handling procedures while collaborating with a multicultural team.",
    job2Badge1: "Adaptability",
    job2Badge2: "Teamwork",
  },
  es: {
    titleStart: "Enfoque",
    titleAccent: "Global",
    subtitle: "Mi experiencia internacional y dominio de varios idiomas me permiten integrarme de forma efectiva en equipos de ingeniería diversos y globales.",
    languagesTitle: "Idiomas",
    spanish: "Español",
    english: "Inglés",
    portuguese: "Portugués",
    spanishLevel: "Nativo",
    englishLevel: "Avanzado (C2)",
    portugueseLevel: "Básico (A2)",
    adaptabilityTitle: "Adaptabilidad Cultural",
    adaptabilityDescription:
      "Capacidad comprobada para rendir en entornos internacionales de alto ritmo en EE.UU., gestionando interacciones diversas con resiliencia.",
    workTravelTitle: "Experiencia Work & Travel USA",
    job1Title: "Asistente de Playa",
    job1Place: "1 Hotels | Miami, FL",
    job1Period: "Dic 2024 - Mar 2025",
    job1Description:
      "Brindé servicio premium en un entorno hotelero de alta gama. Perfeccioné la comunicación en inglés interactuando con huéspedes internacionales y resolviendo incidencias en sitio.",
    job1Badge1: "Atención al Cliente",
    job1Badge2: "Fluidez en Inglés",
    job2Title: "Asistente de Playa y Cajero",
    job2Place: "Boucher Brothers Management | Miami Beach, FL",
    job2Period: "Dic 2023 - Mar 2024",
    job2Description:
      "Gestioné transacciones y logística en una zona turística de alto volumen. Fortalecí liderazgo situacional y manejo de caja trabajando con un equipo multicultural.",
    job2Badge1: "Adaptabilidad",
    job2Badge2: "Trabajo en Equipo",
  },
  pt: {
    titleStart: "Visão",
    titleAccent: "Global",
    subtitle: "Minha experiência internacional e proficiência multilíngue me permitem integrar rapidamente equipes globais de engenharia.",
    languagesTitle: "Idiomas",
    spanish: "Espanhol",
    english: "Inglês",
    portuguese: "Português",
    spanishLevel: "Nativo",
    englishLevel: "Avançado (C2)",
    portugueseLevel: "Básico (A2)",
    adaptabilityTitle: "Adaptabilidade Cultural",
    adaptabilityDescription:
      "Capacidade comprovada de atuar em ambientes internacionais de ritmo acelerado nos EUA, lidando com interações diversas com resiliência.",
    workTravelTitle: "Experiência Work & Travel nos EUA",
    job1Title: "Atendente de Praia",
    job1Place: "1 Hotels | Miami, FL",
    job1Period: "Dez 2024 - Mar 2025",
    job1Description:
      "Prestei atendimento premium em ambiente de hospitalidade de alto padrão. Aprimorei o inglês com interação constante com hóspedes internacionais.",
    job1Badge1: "Atendimento ao Cliente",
    job1Badge2: "Fluência em Inglês",
    job2Title: "Atendente de Praia e Caixa",
    job2Place: "Boucher Brothers Management | Miami Beach, FL",
    job2Period: "Dez 2023 - Mar 2024",
    job2Description:
      "Gerenciei transações e logística em área turística de alto volume, desenvolvendo liderança situacional e colaboração multicultural.",
    job2Badge1: "Adaptabilidade",
    job2Badge2: "Trabalho em Equipe",
  },
  ru: {
    titleStart: "Глобальное",
    titleAccent: "Мышление",
    subtitle: "Международный опыт и владение несколькими языками помогают мне эффективно работать в глобальных инженерных командах.",
    languagesTitle: "Языки",
    spanish: "Испанский",
    english: "Английский",
    portuguese: "Португальский",
    spanishLevel: "Родной",
    englishLevel: "Продвинутый (C2)",
    portugueseLevel: "Базовый (A2)",
    adaptabilityTitle: "Культурная Адаптивность",
    adaptabilityDescription:
      "Подтвержденный опыт работы в динамичной международной среде США с устойчивой коммуникацией с клиентами из разных культур.",
    workTravelTitle: "Опыт Work & Travel в США",
    job1Title: "Beach Attendant",
    job1Place: "1 Hotels | Miami, FL",
    job1Period: "Дек 2024 - Мар 2025",
    job1Description:
      "Обеспечивал премиальный сервис в high-end гостиничной среде. Улучшил деловую коммуникацию на английском при работе с международными гостями.",
    job1Badge1: "Клиентский Сервис",
    job1Badge2: "Свободный Английский",
    job2Title: "Beach Attendant & Cashier",
    job2Place: "Boucher Brothers Management | Miami Beach, FL",
    job2Period: "Дек 2023 - Мар 2024",
    job2Description:
      "Работал с транзакциями и логистикой в зоне высокого туристического потока. Развил ситуативное лидерство и командное взаимодействие.",
    job2Badge1: "Адаптивность",
    job2Badge2: "Командная Работа",
  },
  zh: {
    titleStart: "国际化",
    titleAccent: "视野",
    subtitle: "我的国际经历与多语言能力，让我能够快速融入多元化的全球工程团队。",
    languagesTitle: "语言",
    spanish: "西班牙语",
    english: "英语",
    portuguese: "葡萄牙语",
    spanishLevel: "母语",
    englishLevel: "高级 (C2)",
    portugueseLevel: "初级 (A2)",
    adaptabilityTitle: "跨文化适应力",
    adaptabilityDescription:
      "已验证可在美国高节奏国际环境中稳定交付，并高效处理多元客户沟通场景。",
    workTravelTitle: "美国 Work & Travel 经历",
    job1Title: "海滩服务专员",
    job1Place: "1 Hotels | Miami, FL",
    job1Period: "2024年12月 - 2025年3月",
    job1Description:
      "在高端酒店环境提供高质量服务，通过与国际客人的持续互动显著提升英语沟通与现场问题处理能力。",
    job1Badge1: "客户服务",
    job1Badge2: "英语沟通",
    job2Title: "海滩服务与收银",
    job2Place: "Boucher Brothers Management | Miami Beach, FL",
    job2Period: "2023年12月 - 2024年3月",
    job2Description:
      "在高客流旅游区域处理交易与运营流程，提升了情境领导力、现金管理能力与跨文化协作能力。",
    job2Badge1: "适应能力",
    job2Badge2: "团队协作",
  },
}

export function International() {
  const { language, t } = useLanguage()
  const content = internationalContent[language]

  return (
    <section id="international" className="scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          index="07"
          label={t("nav.global")}
          aside="03 languages"
          title={
            <>
              {content.titleStart} <em className="italic text-accent">{content.titleAccent}</em>
            </>
          }
          subtitle={content.subtitle}
        />

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-16">
          <Reveal className="col-span-12 lg:col-span-5 lg:pr-8">
            <h3 className="eyebrow text-stone">{content.languagesTitle}</h3>
            <dl className="mt-4 border-t border-line">
              {[
                { name: content.spanish, level: content.spanishLevel },
                { name: content.english, level: content.englishLevel },
                { name: content.portuguese, level: content.portugueseLevel },
              ].map((item) => (
                <div key={item.name} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                  <dt className="display-title text-[clamp(1.7rem,2.7vw,2.5rem)] leading-none text-ink">{item.name}</dt>
                  <dd className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">{item.level}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t border-line pt-5">
              <h4 className="font-sans text-base font-semibold tracking-tight text-ink">{content.adaptabilityTitle}</h4>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">{content.adaptabilityDescription}</p>
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-7 lg:border-l lg:border-line lg:pl-8" delay={0.1}>
            <h3 className="eyebrow text-stone">{content.workTravelTitle}</h3>
            <div className="mt-4 border-t border-line">
              {[
                {
                  title: content.job1Title,
                  place: content.job1Place,
                  period: content.job1Period,
                  description: content.job1Description,
                  badges: [content.job1Badge1, content.job1Badge2],
                },
                {
                  title: content.job2Title,
                  place: content.job2Place,
                  period: content.job2Period,
                  description: content.job2Description,
                  badges: [content.job2Badge1, content.job2Badge2],
                },
              ].map((job, index) => (
                <article key={job.title} className="group grid grid-cols-12 gap-x-4 gap-y-3 border-b border-line py-6 md:py-7">
                  <div className="col-span-12 md:col-span-4">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-accent-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-stone">{job.period}</p>
                  </div>
                  <div className="col-span-12 md:col-span-8">
                    <h4 className="display-title text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight text-ink transition-transform duration-300 group-hover:translate-x-1">
                      {job.title}
                    </h4>
                    <p className="mt-1 font-sans text-sm font-medium text-accent-ink">{job.place}</p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{job.description}</p>
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                      {job.badges.join(" / ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
