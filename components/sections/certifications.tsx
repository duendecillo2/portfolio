"use client";

import { useLanguage, type Language } from "@/contexts/language-context";
import { Reveal, SectionHeading } from "@/components/ui/reveal";

interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  description?: string;
  skills: string[];
}

const certifications: Certification[] = [
  {
    name: "Databases and SQL",
    issuer: "TodoCode",
    date: "Mar 2026",
    description: "Comprehensive review to strengthen core foundations in relational algebra and SQL/PLSQL.",
    skills: ["SQL", "PL/SQL", "Relational Algebra", "Databases"],
  },
  {
    name: "JavaScript with NodeJS",
    issuer: "Udemy",
    date: "Jul 2025",
    credentialId: "UC-89f93d31-6090-496b-8b4c-4159cf7b04c6",
    skills: ["Node.js", "JavaScript"],
  },
  {
    name: "Generative AI Core Foundations",
    issuer: "Microsoft",
    date: "Jun 2025",
    skills: ["Artificial Intelligence (AI)"],
  },
  {
    name: "Foundation C# With Microsoft",
    issuer: "Microsoft",
    date: "Aug 2024",
    skills: ["C#", "Analytical Capability", "Critical Thinking"],
  },
  {
    name: "#ICanCode JA",
    issuer: "Junior Achievement Argentina",
    date: "Jul 2024",
    skills: ["CSS", "HTML5", "JavaScript", "Bootstrap"],
  },
  {
    name: "C Language From Zero To Expert",
    issuer: "Udemy",
    date: "Sep 2022",
    credentialId: "UC-69720ff3-1d01-4035-9f4a-58dc6fed3023",
    skills: ["C (Programming Language)", "Analytical Capability"],
  },
  {
    name: "Plan Your Future - JA",
    issuer: "Junior Achievement Argentina",
    date: "Oct 2022",
    skills: ["Planning", "Public Speaking", "Soft Skills"],
  },
  {
    name: "Certification in Ruby and JS: 'Sé Programar'",
    issuer: "Mumuki / Argentina Programa",
    date: "Apr 2022",
    credentialId: "X3ewano9u_S6RWg3",
    skills: ["JavaScript", "Ruby", "Problem Solving"],
  },
  {
    name: "#Socios2021 Apprenticeship",
    issuer: "Junior Achievement Argentina",
    date: "Jun 2022",
    skills: ["Public Speaking", "Critical Thinking", "Leadership"],
  },
];

const certificationsContent: Record<Language, { headingStart: string; headingAccent: string; idLabel: string; translatedDescription: string }> = {
  en: {
    headingStart: "Licenses &",
    headingAccent: "Certifications",
    idLabel: "ID",
    translatedDescription: "Comprehensive review to strengthen core foundations in relational algebra and SQL/PLSQL.",
  },
  es: {
    headingStart: "Licencias y",
    headingAccent: "Certificaciones",
    idLabel: "ID",
    translatedDescription: "Repaso integral para fortalecer los fundamentos de álgebra relacional y SQL/PLSQL.",
  },
  pt: {
    headingStart: "Licenças e",
    headingAccent: "Certificações",
    idLabel: "ID",
    translatedDescription: "Revisão abrangente para fortalecer fundamentos de álgebra relacional e SQL/PLSQL.",
  },
  ru: {
    headingStart: "Лицензии и",
    headingAccent: "Сертификаты",
    idLabel: "ID",
    translatedDescription: "Комплексный курс для укрепления базы по реляционной алгебре и SQL/PLSQL.",
  },
  zh: {
    headingStart: "许可证与",
    headingAccent: "认证",
    idLabel: "编号",
    translatedDescription: "系统复习关系代数与 SQL/PLSQL 核心基础。",
  },
}

export function Certifications() {
  const { language, t } = useLanguage()
  const content = certificationsContent[language]

  return (
    <section id="certifications" className="scroll-mt-20 border-t border-line bg-paper-deep/[0.45] py-20 md:py-28">
      <div className="shell">
        <SectionHeading
          index="06"
          label={t("nav.certifications")}
          aside="09 credentials"
          title={
            <>
              {content.headingStart} <em className="italic text-accent">{content.headingAccent}</em>
            </>
          }
        />

        <div className="mt-12 grid gap-x-12 border-t border-line md:mt-16 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal key={cert.name} delay={(index % 2) * 0.05}>
              <article className="group grid grid-cols-[2rem_1fr] gap-x-3 border-b border-line py-6">
                <span className="font-mono text-[10px] tracking-[0.12em] text-stone transition-colors group-hover:text-accent-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-sans text-base font-semibold leading-snug tracking-tight text-ink md:text-lg">
                      {cert.name}
                    </h3>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                      {cert.date}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent-ink">{cert.issuer}</p>
                  {cert.description ? (
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                      {cert.name === "Databases and SQL" ? content.translatedDescription : cert.description}
                    </p>
                  ) : null}
                  {cert.credentialId ? (
                    <p className="mt-2 break-all font-mono text-[10px] tracking-[0.04em] text-stone">
                      {content.idLabel}: {cert.credentialId}
                    </p>
                  ) : null}
                  <p className="mt-3 font-mono text-[10px] uppercase leading-5 tracking-[0.08em] text-stone">
                    {cert.skills.join(" · ")}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
