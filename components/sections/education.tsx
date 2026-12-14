"use client";

import { useLanguage, type Language } from "@/contexts/language-context";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

interface EducationItem {
  school: string;
  degree: string;
  period: string;
  grade: string;
  description: string;
}

const baseEducation: EducationItem[] = [
  {
    school: "Universidad Empresarial 'Siglo 21'",
    degree: "Bachelor of Science - BS, Computer Software Engineering",
    period: "Oct 2025 - Jun 2027",
    grade: "8.00",
    description: "Focus on scalable software architectures, cloud computing strategies, and agile project management for enterprise environments.",
  },
  {
    school: "Universidad Tecnológica Nacional",
    degree: "Bachelor's in Systems Engineering",
    period: "Apr 2022 - Oct 2025",
    grade: "8.00",
    description: "Information Systems Engineering focuses on designing, implementing, organizing, and managing the information systems required by public and private organizations. It combines knowledge of mathematics, programming, data management, software, hardware, and networks.",
  },
  {
    school: "Nuestra Señora De Luján",
    degree: "Bachelor of Science - BS, Social Sciences",
    period: "Mar 2016 - Dec 2021",
    grade: "8.70",
    description: "Developed strong analytical foundations, critical thinking, and communication skills essential for effective stakeholder management and team leadership.",
  },
]

const educationContent: Record<Language, { headingStart: string; headingAccent: string; gradeLabel: string; items: EducationItem[] }> = {
  en: {
    headingStart: "Academic",
    headingAccent: "Background",
    gradeLabel: "Grade",
    items: baseEducation,
  },
  es: {
    headingStart: "Formación",
    headingAccent: "Académica",
    gradeLabel: "Promedio",
    items: [
      { ...baseEducation[0], degree: "Licenciatura en Ingeniería de Software", description: "Enfoque en arquitecturas de software escalables, estrategias cloud y gestión ágil de proyectos en entornos empresariales." },
      { ...baseEducation[1], degree: "Ingeniería en Sistemas de Información", description: "La carrera se centra en diseñar, implementar, organizar y gestionar sistemas de información para organizaciones públicas y privadas, integrando matemática, programación, datos, software, hardware y redes." },
      { ...baseEducation[2], degree: "Bachiller en Ciencias Sociales", description: "Desarrollé bases sólidas de análisis, pensamiento crítico y comunicación para una mejor gestión de stakeholders y liderazgo de equipos." },
    ],
  },
  pt: {
    headingStart: "Formação",
    headingAccent: "Acadêmica",
    gradeLabel: "Média",
    items: [
      { ...baseEducation[0], degree: "Bacharelado em Engenharia de Software", description: "Foco em arquiteturas escaláveis de software, estratégias de cloud computing e gestão ágil de projetos em contexto corporativo." },
      { ...baseEducation[1], degree: "Engenharia de Sistemas de Informação", description: "Curso orientado ao desenho, implementação e gestão de sistemas de informação para organizações públicas e privadas." },
      { ...baseEducation[2], degree: "Bacharelado em Ciências Sociais", description: "Base sólida em análise crítica, comunicação e pensamento estruturado para liderança técnica e colaboração com stakeholders." },
    ],
  },
  ru: {
    headingStart: "Академическая",
    headingAccent: "База",
    gradeLabel: "Средний балл",
    items: [
      { ...baseEducation[0], degree: "Бакалавр, Software Engineering", description: "Фокус на масштабируемой архитектуре ПО, cloud-стратегиях и agile-управлении проектами." },
      { ...baseEducation[1], degree: "Бакалавриат, Информационные Системы", description: "Направление включает проектирование, внедрение и управление информационными системами для частных и государственных организаций." },
      { ...baseEducation[2], degree: "Бакалавр, Социальные Науки", description: "Сформировал сильные аналитические навыки, критическое мышление и коммуникацию для эффективной командной работы." },
    ],
  },
  zh: {
    headingStart: "教育",
    headingAccent: "背景",
    gradeLabel: "成绩",
    items: [
      { ...baseEducation[0], degree: "软件工程学士", description: "重点学习可扩展软件架构、云计算策略与企业级敏捷项目管理。" },
      { ...baseEducation[1], degree: "信息系统工程学士", description: "课程聚焦于组织级信息系统的设计、实现、组织与管理，涵盖数学、编程、数据、软硬件与网络。" },
      { ...baseEducation[2], degree: "社会科学学士", description: "培养了分析能力、批判性思维与沟通能力，为跨团队协作与领导力打下基础。" },
    ],
  },
}

export function Education() {
  const { language, t } = useLanguage()
  const content = educationContent[language]

  return (
    <section id="education" className="scroll-mt-20 py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          index="05"
          label={t("nav.education")}
          aside="03 programs"
          title={
            <>
              {content.headingStart} <em className="italic text-accent">{content.headingAccent}</em>
            </>
          }
        />

        <div className="mt-12 border-t border-line md:mt-16">
          {content.items.map((item, index) => (
            <Reveal key={item.school} delay={index * 0.05}>
              <article className="group grid grid-cols-12 gap-x-4 gap-y-4 border-b border-line py-8 md:py-10">
                <div className="col-span-12 md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">{item.period}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                    {content.gradeLabel}: {item.grade}
                  </p>
                </div>
                <div className="col-span-12 md:col-span-6">
                  <h3 className="display-title text-[clamp(1.65rem,2.7vw,2.5rem)] leading-[1.02] text-ink transition-transform duration-300 group-hover:translate-x-1">
                    {item.degree}
                  </h3>
                  <p className="mt-2 font-sans text-base font-semibold tracking-tight text-accent-ink md:text-lg">
                    {item.school}
                  </p>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <p className="text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
