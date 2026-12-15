"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "en" | "es" | "pt" | "ru" | "zh"

interface LanguageContextType {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

interface LanguageProviderProps {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check if there's a saved language preference
    const savedLanguage = localStorage.getItem("language")
    if (savedLanguage && isSupportedLanguage(savedLanguage)) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (newLanguage: Language) => {
    setLanguage(newLanguage)
    localStorage.setItem("language", newLanguage)
    // Force an update to any component using translations
    document.dispatchEvent(new Event('languageChanged'))
  }

  const t = (key: string): string => {
    if (!mounted) return translations.en?.[key] || key

    const selectedLanguage = translations[language] || translations.en || {}
    return selectedLanguage[key] || translations.en?.[key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

// Translations
const translations: Partial<Record<Language, Record<string, string>>> = {
  en: {
    // Navbar
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.certifications": "Certifications",
    "nav.global": "Global",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    // Hero
    "hero.title": "Juan Martin Canguillen",
    "hero.subtitle": "AI Engineer | Software Engineer · Systems Engineer",
    "hero.viewProjects": "View Projects",
    "hero.downloadCV": "Download CV",

    // About
    "about.title": "About Me",
    "about.subtitle": "Get to know me better",
    "about.description1":
      "Software engineer with more than 4 years building production software. I develop web application features, integrate REST APIs and automate processes, with a focus on applying AI to concrete business problems.",
    "about.description2":
      "In my last role I built an automation layer with language models that classifies and routes operational data automatically, cutting manual processing by 40%. Today I own services and automation end to end at Singular Innovation.",
    "about.fact1.title": "AI Engineer",
    "about.fact1.description": "Applying AI to concrete business problems",
    "about.fact2.title": "Production Software",
    "about.fact2.description": "4+ years shipping web apps, APIs and automation",
    "about.fact3.title": "B.Sc. Software Engineering",
    "about.fact3.description": "Universidad Empresarial Siglo 21",
    "about.fact4.title": "La Plata, Buenos Aires",
    "about.fact4.description": "Based in Argentina · Remote (UTC-3)",

    // Skills
    "skills.title": "Skills",
    "skills.subtitle": "Technologies and abilities I've acquired",
    "skills.category1": "Programming Skills",
    "skills.category2": "Frameworks & Tools",
    "skills.category3": "Concepts",
    "skills.category4": "Languages",

    // Skills detailed sections
    "skills.core.title": "Core Skills",
    "skills.core.description": "The essentials.",
    "skills.core.skill1": "Languages: Python, JavaScript, C, C#, HTML/CSS, SQL",
    "skills.core.skill2": "Paradigms: Object-Oriented Programming (OOP), Functional Programming, Logic Programming",
    "skills.core.skill3": "Low-level: Advanced C (Kernel dev), Assembler x86, Bash",

    "skills.frameworks.title": "Frameworks, Libraries & Tools",
    "skills.frameworks.description": "Things I use daily as a developer.",
    "skills.frameworks.skill1": "Django, NestJS, React, Node.js, Bootstrap, Tailwind CSS",
    "skills.frameworks.skill2": "Git, Linux, Docker, Nginx, Zustand, React Query",
    "skills.frameworks.skill3": "SQLite, MySQL, PostgreSQL, Redis",

    "skills.architecture.title": "Software Architecture & Design",
    "skills.architecture.description": "This includes my formal training and ability to build well-thought-out software.",
    "skills.architecture.skill1": "MVC, REST APIs",
    "skills.architecture.skill2": "SOLID & GRASP Principles",
    "skills.architecture.skill3": "GoF Design Patterns",
    "skills.architecture.skill4": "UML, BPMN",

    "skills.methodologies.title": "Methodologies & Practices",
    "skills.methodologies.description": "How I work and organize myself in a professional environment.",
    "skills.methodologies.skill1": "Agile",
    "skills.methodologies.skill2": "TDD",
    "skills.methodologies.skill3": "Clean Code",

    "skills.other.title": "Other Languages & Tech",
    "skills.other.description": "More niche things.",
    "skills.other.skill1": "Haskell, Prolog, Smalltalk",

    "skills.languages.title": "Languages",
    "skills.languages.description": "Natural languages.",
    "skills.languages.skill1": "Spanish (Native)",
    "skills.languages.skill2": "English (C2 - Advanced)",
    "skills.languages.skill3": "Portuguese (A2)",

    // Experience
    "experience.title": "Experience & Education",
    "experience.subtitle": "My professional journey",
    "experience.professional": "Professional Experience",
    "experience.job1.title": "AI Engineer",
    "experience.job1.company": "Singular Innovation",
    "experience.job1.period": "Oct 2026 – Present",
    "experience.job1.description":
      "Ship production workflows on n8n, Make and Airtable over REST APIs and webhooks. Write LLM steps with functional prompts, confidence thresholds and human review routing. Own data modeling, dashboards, docs and cross-functional delivery of stable systems.",
    "experience.job2.title": "Software Engineer",
    "experience.job2.company": "Afrus Impact Technologies Corporation",
    "experience.job2.period": "Sep 2025 – Sep 2026",
    "experience.job2.description":
      "Batch engine for millions of daily leads (Node.js / NestJS), throughput +35%. OpenAI / Anthropic APIs with custom RAG to automate extraction, +40% task efficiency. Vue.js / TypeScript front ends, page load times -25%, with Docker, AWS and GitHub Actions.",
    "experience.job3.title": "Software Engineer Intern",
    "experience.job3.company": "Blue Alba",
    "experience.job3.period": "Jun 2025 – Sep 2025",
    "experience.job3.description":
      "Owned a standalone MVP end to end in Agile, from requirements to deployment. Peer reviews, 95%+ unit-test coverage and production docs for a 200+ user dashboard.",
    "experience.job4.title": "Data & Infrastructure Engineer",
    "experience.job4.company": "PhysaFlow",
    "experience.job4.period": "Oct 2024 – May 2025",
    "experience.job4.description":
      "ETL pipelines over GTFS / BGP / AIS / TLE data into relational and graph models, 12 verticals. Compliance and licensing for 20+ official sources, ISO / IATA QA, provenance tracking. PostgreSQL schemas and analytical SQL tuned for sub-second monitoring latency.",
    "experience.job5.title": "Full Stack Web Developer",
    "experience.job5.company": "Self-Employed",
    "experience.job5.period": "Dec 2021 – Oct 2024",
    "experience.job5.description":
      "Built full-stack solutions, including a real-time auction platform for concurrent bidding. 10+ client apps with Next.js, React and Django, 3 weeks faster to launch.",
    "experience.education": "Education",
    "experience.edu1.degree": "B.Sc. Computer Software Engineering",
    "experience.edu1.institution": "Universidad Empresarial Siglo 21 (UES21)",
    "experience.edu1.period": "Oct 2025 – Jun 2027",
    "experience.edu1.description": "Ongoing",
    "experience.edu2.degree": "B.Sc. Systems Engineering",
    "experience.edu2.institution": "Universidad Tecnológica Nacional (UTN), La Plata",
    "experience.edu2.period": "Apr 2022 – Oct 2025",
    "experience.edu2.description": "Completed",
    "experience.edu3.degree": "High School Diploma – Social Sciences",
    "experience.edu3.institution": "Nuestra Señora de Luján, La Plata",
    "experience.edu3.period": "2016 – 2021",
    "experience.edu3.description": "Completed",

    // Projects
    "projects.title": "Projects",
    "projects.subtitle": "Some of my recent work",
    "projects.rentchain.title": "RentChain — Cardano Rental Escrow",
    "projects.rentchain.description":
      "A rental protocol on Cardano: security-deposit escrow, rent collection with immutable receipts and 2-of-3 dispute resolution, built at the Cardano DevX Hackathon 2026 with Gonzalo Ranieri, a partner and long-time personal friend.",
    "projects.rentchain.longDescription":
      "RentChain was born in December 2026 during the Cardano DevX Hackathon, from a conversation between Gonzalo Ranieri and me. Gonzalo is a partner and a close personal friend of many years; we had long wanted to build something together that was more than another CRUD app. The hackathon brief was about real-world assets and tokenization, and we saw a concrete gap: a residential lease moves three flows of money — the security deposit, monthly rent and disputes — and today all three depend on a person's good faith and a WhatsApp thread.\n\nToday the agency or landlord holds the deposit commingled with their own capital, the payment history lives inside a chat, and 'in arrears' is an opinion rather than a fact. The tenant cannot prove they paid; the landlord cannot prove they were not paid. We were not trying to decide the legal validity of a lease or pretend a smart contract can judge whether someone damaged a wall — that needs human arbitration. We wanted to move the execution layer of the money onto deterministic rules that both sides can verify.\n\nWe built a monorepo with three Plutus V3 validators in Aiken: deposit_escrow handles the deposit lifecycle, release, refund and dispute; payment_schedule is a one-shot minting policy that creates a schedule token from a seed UTxO; and payment spends and extends the state. The off-chain layer in TypeScript with MeshJS exposes PaymentContract and DepositEscrowContract, and the CIP-57 blueprint is the only contract between on-chain and off-chain. The protocol rules are written down in spec/ (escrow.md, payment.md, dispute.md and giftcard.md) and move with the code.\n\nEvery rule is designed to fail closed. A rent payment must spend a UTxO owned by the tenant, carry the exact amount and asset, tag the rent outputs with the schedule's own OutputReference so one payout cannot satisfy two schedules, keep paid_at inside the transaction's validity range (at most ten minutes) so a payment cannot be back-dated, and derive the next datum from the previous one so receipts can never be removed or reordered. Anyone can flag an overdue schedule without moving funds. If the parties disagree, StartDispute freezes the deposit in place without moving it and ResolveDispute pays it once two of three parties sign — landlord, tenant and an arbiter whose key hash is a parameter of the validator, not a datum field, so whoever opens an escrow cannot choose the third party of their own dispute.\n\nThe frontend in Vite, React and TypeScript follows a deliberate visual direction: 'a ledger instrument, not a dashboard.' Deep indigo canvas with a 56px grid, money in gold, protocol in violet, on-chain links in sky blue, and every chain value in a self-hosted Iosevka subset (48 KB for two weights). Tenant and landlord consoles read the lease live from Cardano, connect through CIP-30, explain every term with an accessible glossary, and have designed empty, loading and error states; contrast was measured and touch targets are 44px. The app can target preprod through a Blockfrost-compatible provider or a local Yaci DevKit chain, with the same builders used in tests.\n\nWe ran an integration and security audit that found a real double-satisfaction risk in the escrow, reproduced it with validator tests and closed it with a schedule-scoped payout tag. The repo records 109 Aiken checks, 51 off-chain tests across nine files, the frontend Vitest suite and a live devnet round-trip. On preprod we published the script addresses, policy IDs and transaction hashes, plus a script that recomputes those values from the blueprint and verifies them against the chain. And because it is a hackathon project, we are explicit about what it does not have: paying users or revenue, a damage oracle, a CloseSchedule path, and wallet onboarding for non-crypto users. The on-chain history also grows inside the datum, a known debt with a recorded indexer/Merkle-root mitigation plan.\n\nThe business model targets the landlord: 1–2% of monthly rent or USD 10 per property per month, against the 4.15% of total contract value charged by an agency in Buenos Aires, with a measured cost of about 0.24 ADA (~USD 0.03) per on-chain collection. Beyond the contract, what excited us was building the verifiable history that a lender, insurer or scoring platform could consume next. We built it together — two engineers, a few intense hackathon days and the same obsession with stating exactly what the protocol does and does not do. That honesty was the most fun part of building it with Gonzalo, and it is why this project holds a special place in my portfolio.",
    "projects.rentchain.date": "2026",
    "projects.dental.title": "Nordental Pilar — Dental Clinic Platform",
    "projects.dental.description":
      "Editorial website for Nordental Pilar, the dental implant practice of Dr. Oscar Alberto Canguillen in Pilar, Buenos Aires: treatments, a four-step implant protocol, clinic gallery, FAQ and WhatsApp booking.",
    "projects.dental.longDescription":
      "Nordental Pilar is the online home of the dental practice of Dr. Oscar Alberto Canguillen in Pilar, Buenos Aires. The site needed to present implant dentistry with the same care as the consultation itself: more than 20 years of practice in Pilar, 12 years dedicated to dental implantology and training at the UNLP School of Dentistry, explained without clinical jargon or generic marketing promises.\n\nThe creative direction is built around a simple idea: 'implants planned to the millimetre.' I paired an editorial serif display voice with a restrained palette of warm paper, deep green-black ink and a single terracotta accent, then supported the story with a custom technical illustration showing the crown, abutment, titanium implant and maxillary bone. Every visual element has a job: explain the treatment and reduce anxiety before the first appointment.\n\nThe site walks through the criterion behind each case, the four-stage Nordental protocol (evaluation and diagnosis, implant placement, osseointegration and the definitive crown) as accessible tabs, the full range of treatments (implantology, general dentistry, endodontics, periodontics and aesthetic dentistry), the doctor's background, the clinic spaces and a practical FAQ. Booking is one tap away through WhatsApp, with address, opening hours, coverage and payment information at the bottom.\n\nBuilt with Next.js and deployed on Vercel, the page is responsive from small phones to wide desktop screens, uses semantic sections and keyboard-accessible controls, and includes local SEO metadata for Pilar. I designed and built the new site end to end, replacing the earlier version and its demo video with the current live experience.",
    "projects.dental.date": "2026",
    "projects.project1.title": "Auction Website",
    "projects.project1.description":
      "Real-time bidding platform with WebSockets for live updates, user authentication, responsive design, and enhanced UX/UI experience built with Django.",
    "projects.project1.longDescription":
      "This auction website is a comprehensive platform that enables users to create listings, place bids, and participate in real-time auctions. The application leverages WebSockets to provide instant updates on bidding activity without requiring page refreshes, creating a dynamic and engaging user experience.\n\nKey features include user authentication and authorization, real-time notifications, responsive design for all device types, and an intuitive admin interface for managing listings and users. The platform also includes a robust search and filtering system, allowing users to easily find items of interest.\n\nThe frontend was built with HTML, CSS, and JavaScript, with a focus on creating an accessible and user-friendly interface. The backend was developed using Django, with SQLite as the database. WebSockets were implemented using Django Channels to enable the real-time functionality.\n\nThis project demonstrates my ability to build complex, interactive web applications with a focus on user experience and real-time functionality.",
    "projects.project1.date": "2024",
    "projects.project2.title": "Ticket Management System",
    "projects.project2.description":
      "Full-stack web platform with authentication, CRUD operations, and admin panel using Django and React.",
    "projects.project2.longDescription":
      "The Ticket Management System is a comprehensive solution designed to streamline the process of creating, tracking, and resolving support tickets. This full-stack application combines the power of Django on the backend with React on the frontend to deliver a seamless user experience.\n\nThe system features a robust authentication system with role-based access control, allowing different levels of access for administrators, support staff, and end-users. Users can create tickets, attach files, add comments, and track the status of their requests in real-time.\n\nThe admin panel provides powerful tools for managing tickets, including assignment capabilities, priority settings, categorization, and detailed reporting. The dashboard offers at-a-glance insights into ticket volumes, resolution times, and staff performance metrics.\n\nThe frontend was built with React and Bootstrap, creating a responsive and intuitive interface that works across all devices. The backend leverages Django's powerful ORM and REST framework to provide a secure and scalable API.\n\nThis project showcases my ability to build complex, data-driven applications with sophisticated user interfaces and robust backend systems.",
    "projects.project2.date": "2024",
    "projects.project3.title": "Mundo Figus Store",
    "projects.project3.description":
      "Full-stack SEO-driven e-commerce platform designed to scale online sales and organic acquisition.",
    "projects.project3.longDescription":
      "Mundo Figus Store — Full-Stack E-commerce Platform\n\nDesigned and developed a scalable, SEO-driven e-commerce platform for a retail client seeking to expand market reach and increase online sales through organic traffic growth. Built the entire solution end-to-end, acting as Full-Stack Engineer + DevOps Owner.\n\nCore Responsibilities\n\nArchitected a production-grade platform using Next.js, NestJS, PostgreSQL, Docker, and automated CI/CD pipelines.\n\nEngineered an SEO-first storefront with server-side rendering, indexable dynamic pages, metadata optimization, fast load times, and search-friendly product architecture.\n\nDeveloped secure backend services with JWT authentication, role-based admin access, REST APIs, and robust business logic.\n\nModeled and implemented a relational database supporting thousands of products, orders, customers, stock management, and transactional workflows.\n\nIntegrated Mercado Pago payment processing and custom shipping flows.\n\nBuilt advanced e-commerce features: cart, checkout, search, filtering, order history, admin dashboard, stock control, promotions, and catalog management.\n\nDeployed and maintained infrastructure on a private VPS using Nginx, containers, and automated release workflows.\n\nEngineering Highlights\n\nImplemented queue-based processing to handle concurrent order volume safely and prevent race conditions during peak demand.\n\nOptimized platform performance, scalability, and maintainability for long-term growth.\n\nDelivered a business-focused system capable of scaling both technically and commercially.\n\nOutcome\n\nA high-performance online store positioned for growth through SEO acquisition, operational efficiency, and scalable architecture.",
    "projects.project3.date": "2026",
    "projects.project4.title": "MundoFigus Mobile App",
    "projects.project4.description":
      "Native mobile app for the Mundo Figus sticker-album business: browse the album catalog, track which stickers you own or still need, and buy or exchange the missing ones with a built-in cart and checkout.",
    "projects.project4.longDescription":
      "MundoFigus Mobile App — Native sticker-album commerce app\n\nBuilt the mobile app for Mundo Figus, a sticker-album business, covering the full customer journey: discovering the album catalog, tracking the collection and buying or exchanging the missing stickers.\n\nMobile app (Flutter / Dart)\nCross-platform app built with Flutter and Dart, using Riverpod for state management, GoRouter for navigation and flutter_secure_storage to keep auth tokens on the device. The UI includes the album catalog by release year, the album detail with a numbered sticker grid (owned, missing and just-acquired states) and the cart with subtotal, totals and checkout.\n\nBackend (FastAPI / PostgreSQL)\nREST API with FastAPI, SQLAlchemy models and Alembic migrations on PostgreSQL, Redis for caching and background jobs with Celery, Mercado Pago for payments and Firebase Cloud Messaging for push notifications and in-app updates.\n\nAdmin panel (React / TypeScript)\nWeb admin for managing albums, stock and orders, built with React, TypeScript, Vite, Material UI and React Query.\n\nInfrastructure\nDocker Compose orchestrating the API, PostgreSQL and Redis behind Nginx, with Codemagic CI/CD pipelines producing signed Android App Bundles and automated in-app updates.",
    "projects.project4.date": "2025",
    "projects.liveDemo": "Live Demo",
    "projects.viewCode": "View Code",
    "projects.viewDetails": "View Details",
    "projects.backToProjects": "Back to Projects",
    "projects.technologies": "Technologies Used",
    "projects.projectGallery": "Project Gallery",
    "projects.demoVideo": "Demo Video",
    "projects.description": "Description",

    // Achievements
    "achievements.title": "Achievements",
    "achievements.subtitle": "Recognition and accomplishments",
    "achievements.achievement1.title": "Argentina Programa – #SéProgramar",
    "achievements.achievement1.description": "Certification in Ruby and JavaScript programming",
    "achievements.achievement2.title": "C Language from 0 to Expert",
    "achievements.achievement2.description": "Comprehensive course on C programming",
    "achievements.achievement3.title": "Microsoft & Fundación – C# Fundamentals",
    "achievements.achievement3.description": "Certification in C# programming fundamentals",
    "achievements.achievement4.title": "Junior Achievement Programs",
    "achievements.achievement4.description": "#YoPuedoProgramar, Plan Your Future & Personal Finance",
    "achievements.achievement5.title": "Self-taught English",
    "achievements.achievement5.description": "Achieved bilingual proficiency through self-study",

    // Contact
    "contact.title": "Contact Me",
    "contact.subtitle": "Let's get in touch",
    "contact.info": "Contact Information",
    "contact.location": "Location",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.collaborate": "Ready to collaborate?",
    "contact.emailMe": "Email Me",
    "contact.copyright": "All rights reserved.",
  },
  es: {
    // Navbar
    "nav.about": "Sobre Mí",
    "nav.skills": "Habilidades",
    "nav.experience": "Experiencia",
    "nav.education": "Educación",
    "nav.certifications": "Certificaciones",
    "nav.global": "Global",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",

    // Hero
    "hero.title": "Juan Martin Canguillen",
    "hero.subtitle": "Ingeniero de IA | Ingeniero de Software · Ingeniero en Sistemas",
    "hero.viewProjects": "Ver Proyectos",
    "hero.downloadCV": "Descargar CV",

    // About
    "about.title": "Sobre Mí",
    "about.subtitle": "Conóceme mejor",
    "about.description1":
      "Ingeniero de software con más de 4 años construyendo software de producción. Desarrollo features web, integro REST APIs y automatizo procesos, con foco en aplicar IA a problemas concretos de negocio.",
    "about.description2":
      "En mi último rol construí una capa de automatización con modelos de lenguaje que clasifica y rutea datos operacionales en automático, reduciendo el procesamiento manual en un 40%. Hoy me hago cargo de los servicios y la automatización de punta a punta en Singular Innovation.",
    "about.fact1.title": "Ingeniero de IA",
    "about.fact1.description": "Aplicando IA a problemas concretos de negocio",
    "about.fact2.title": "Software de Producción",
    "about.fact2.description": "4+ años entregando web apps, APIs y automatización",
    "about.fact3.title": "Lic. en Ingeniería de Software",
    "about.fact3.description": "Universidad Empresarial Siglo 21",
    "about.fact4.title": "La Plata, Buenos Aires",
    "about.fact4.description": "Basado en Argentina · Remoto (UTC-3)",

    // Skills
    "skills.title": "Habilidades",
    "skills.subtitle": "Tecnologías y capacidades que he adquirido",
    "skills.category1": "Habilidades de Programación",
    "skills.category2": "Frameworks y Herramientas",
    "skills.category3": "Conceptos",
    "skills.category4": "Idiomas",

    // Skills detailed sections
    "skills.core.title": "Habilidades Principales",
    "skills.core.description": "Lo esencial.",
    "skills.core.skill1": "Lenguajes: Python, JavaScript, C, C#, HTML/CSS, SQL",
    "skills.core.skill2": "Paradigmas: Programación Orientada a Objetos (POO), Programación Funcional, Programación Lógica",
    "skills.core.skill3": "Bajo nivel: C Avanzado (dev de Kernel), Assembler x86, Bash",

    "skills.frameworks.title": "Frameworks, Librerías y Herramientas",
    "skills.frameworks.description": "Lo que uso a diario como desarrollador.",
    "skills.frameworks.skill1": "Django, NestJS, React, Node.js, Bootstrap, Tailwind CSS",
    "skills.frameworks.skill2": "Git, Linux, Docker, Nginx, Zustand, React Query",
    "skills.frameworks.skill3": "SQLite, MySQL, PostgreSQL, Redis",

    "skills.architecture.title": "Arquitectura y Diseño de Software",
    "skills.architecture.description": "Esto incluye mi formación formal y capacidad para construir software bien diseñado.",
    "skills.architecture.skill1": "MVC, APIs REST",
    "skills.architecture.skill2": "Principios SOLID y GRASP",
    "skills.architecture.skill3": "Patrones de Diseño GoF",
    "skills.architecture.skill4": "UML, BPMN",

    "skills.methodologies.title": "Metodologías y Prácticas",
    "skills.methodologies.description": "Cómo trabajo y me organizo en un entorno profesional.",
    "skills.methodologies.skill1": "Agile",
    "skills.methodologies.skill2": "TDD",
    "skills.methodologies.skill3": "Clean Code",

    "skills.other.title": "Otros Lenguajes y Tecnologías",
    "skills.other.description": "Cosas más específicas.",
    "skills.other.skill1": "Haskell, Prolog, Smalltalk",

    "skills.languages.title": "Idiomas",
    "skills.languages.description": "Lenguajes naturales.",
    "skills.languages.skill1": "Español (Nativo)",
    "skills.languages.skill2": "Inglés (C2 - Avanzado)",
    "skills.languages.skill3": "Portugués (A2)",

    // Experience
    "experience.title": "Experiencia y Educación",
    "experience.subtitle": "Mi trayectoria profesional",
    "experience.professional": "Experiencia Profesional",
    "experience.job1.title": "Ingeniero de IA",
    "experience.job1.company": "Singular Innovation",
    "experience.job1.period": "Oct 2026 – Presente",
    "experience.job1.description":
      "Despliego workflows en producción sobre n8n, Make y Airtable mediante REST APIs y webhooks. Escribo pasos con LLMs usando prompts funcionales, umbrales de confianza y ruteo a revisión humana. Me hago cargo del modelado de datos, los dashboards, la documentación y el delivery interdisciplinario de sistemas estables.",
    "experience.job2.title": "Ingeniero de Software",
    "experience.job2.company": "Afrus Impact Technologies Corporation",
    "experience.job2.period": "Sep 2025 – Sep 2026",
    "experience.job2.description":
      "Batch engine para millones de leads diarios (Node.js / NestJS), throughput +35%. APIs de OpenAI / Anthropic con RAG custom para automatizar la extracción, +40% de eficiencia. Frontends Vue.js / TypeScript, tiempos de carga -25%, con Docker, AWS y GitHub Actions.",
    "experience.job3.title": "Ingeniero de Software (Pasantía)",
    "experience.job3.company": "Blue Alba",
    "experience.job3.period": "Jun 2025 – Sep 2025",
    "experience.job3.description":
      "Fui dueño de un MVP independiente end-to-end en Agile, desde los requisitos hasta el despliegue. Code reviews entre pares, 95%+ de cobertura de tests unitarios y documentación de producción para un dashboard de más de 200 usuarios.",
    "experience.job4.title": "Ingeniero de Datos e Infraestructura",
    "experience.job4.company": "PhysaFlow",
    "experience.job4.period": "Oct 2024 – May 2025",
    "experience.job4.description":
      "Pipelines ETL sobre datos GTFS / BGP / AIS / TLE hacia modelos relacionales y de grafos, 12 verticales. Cumplimiento y licencias de más de 20 fuentes oficiales, QA ISO / IATA, trazabilidad de procedencia. Schemas de PostgreSQL y SQL analítico afinados para latencia de monitoreo sub-segundo.",
    "experience.job5.title": "Desarrollador Web Full Stack",
    "experience.job5.company": "Autónomo",
    "experience.job5.period": "Dec 2021 – Oct 2024",
    "experience.job5.description":
      "Construí soluciones full-stack, incluyendo una plataforma de subastas en tiempo real con puja concurrente. Más de 10 apps para clientes con Next.js, React y Django, 3 semanas más rápido para lanzar.",
    "experience.education": "Educación",
    "experience.edu1.degree": "Licenciatura en Ingeniería de Software",
    "experience.edu1.institution": "Universidad Empresarial Siglo 21 (UES21)",
    "experience.edu1.period": "Oct 2025 – Jun 2027",
    "experience.edu1.description": "En curso",
    "experience.edu2.degree": "Ingeniería en Sistemas de Información",
    "experience.edu2.institution": "Universidad Tecnológica Nacional (UTN), La Plata",
    "experience.edu2.period": "Apr 2022 – Oct 2025",
    "experience.edu2.description": "Completado",
    "experience.edu3.degree": "Diploma de Escuela Secundaria – Ciencias Sociales",
    "experience.edu3.institution": "Nuestra Señora de Luján, La Plata",
    "experience.edu3.period": "2016 – 2021",
    "experience.edu3.description": "Completado",

    // Projects
    "projects.title": "Proyectos",
    "projects.subtitle": "Algunos de mis trabajos recientes",
    "projects.rentchain.title": "RentChain — Escrow de Alquiler en Cardano",
    "projects.rentchain.description":
      "Protocolo de alquiler sobre Cardano: escrow del depósito de garantía, cobro de renta con recibos inmutables y resolución de disputas 2-de-3. Nació en el Cardano DevX Hackathon 2026 junto a Gonzalo Ranieri, socio y amigo personal de hace muchos años.",
    "projects.rentchain.longDescription":
      "RentChain nació en diciembre de 2026, durante el Cardano DevX Hackathon, de una conversación entre Gonzalo Ranieri y yo. Gonzalo es socio y amigo personal de hace muchos años; hacía tiempo que queríamos construir algo juntos que no fuera otro CRUD. La consigna del hackathon era sobre activos del mundo real y tokenización, y vimos una grieta concreta: un alquiler residencial mueve tres flujos de plata —el depósito de garantía, la renta mensual y las disputas— y hoy los tres dependen de la buena fe de una persona y de un hilo de WhatsApp.\n\nHoy la inmobiliaria o el propietario retiene el depósito mezclado con su propio capital, el historial de pagos vive en un chat y 'estar en mora' es una opinión más que un hecho. El inquilino no puede probar que pagó; el propietario no puede probar que no le pagaron. No quisimos decidir la validez legal de un contrato ni fingir que un smart contract puede juzgar si alguien rompió una pared: eso requiere arbitraje humano. Queríamos mover la capa de ejecución del dinero a reglas deterministas que ambas partes puedan verificar.\n\nConstruimos un monorepo con tres validadores Plutus V3 en Aiken: deposit_escrow cubre el ciclo del depósito, la liberación, el reintegro y la disputa; payment_schedule es una política de acuñación one-shot que crea un token de horario a partir de un UTxO semilla; y payment consume y extiende el estado. La capa off-chain en TypeScript con MeshJS expone PaymentContract y DepositEscrowContract, y el blueprint CIP-57 es el único contrato entre on-chain y off-chain. Las reglas del protocolo están escritas en spec/ (escrow.md, payment.md, dispute.md y giftcard.md) y se mueven con el código.\n\nCada regla está pensada para fallar cerrado. Un pago de renta debe gastar un UTxO del inquilino, llevar el monto y el asset exactos, atar los outputs de renta al OutputReference del horario propio para que una sola salida no satisfaga dos horarios, mantener paid_at dentro de la validez de la transacción (como máximo diez minutos) para que no se pueda retrofechar, y derivar el siguiente datum del anterior para que los recibos no se puedan borrar ni reordenar. Cualquiera puede marcar un horario en mora sin mover fondos. Si las partes no se ponen de acuerdo, StartDispute congela el depósito en su lugar sin moverlo y ResolveDispute lo paga cuando firman dos de tres partes —propietario, inquilino y un árbitro cuyo key hash es un parámetro del validador y no un campo del datum, así quien abre el escrow no elige el tercero de su propia disputa.\n\nEl frontend en Vite, React y TypeScript sigue una dirección visual deliberada: 'un instrumento de ledger, no un dashboard'. Canvas índigo profundo con grilla de 56px, dinero en dorado, protocolo en violeta, links de cadena en celeste y cada valor de cadena en un subset self-hosted de Iosevka (48 KB en dos pesos). Las consolas de inquilino y propietario leen el alquiler en vivo desde Cardano, conectan por CIP-30, explican cada término con un glosario accesible y tienen estados vacíos, de carga y de error diseñados; el contraste se midió y los targets táctiles son de 44px. La app puede apuntar a preprod mediante un proveedor compatible con Blockfrost o a una cadena local de Yaci DevKit, usando los mismos builders que los tests.\n\nHicimos una auditoría de integración y seguridad que encontró un riesgo real de doble satisfacción en el escrow, lo reprodujo con tests del validador y lo cerró con una etiqueta por OutputReference en el pago. El repo registra 109 checks de Aiken, 51 tests off-chain en nueve archivos, la suite de Vitest del frontend y un round-trip real contra devnet. En preprod publicamos las direcciones de los scripts, policy IDs y hashes de transacciones, más un script que recalcula esos valores desde el blueprint y los verifica contra la cadena. Y porque es un proyecto de hackathon, somos explícitos sobre lo que no tiene: usuarios pagos ni ingresos, un oráculo de daños, un camino CloseSchedule y onboarding de wallets para usuarios no cripto. El historial on-chain también crece dentro del datum, una deuda conocida con un plan registrado de indexer/raíz de Merkle.\n\nEl modelo de negocio apunta al propietario: 1–2% de la renta mensual o USD 10 por propiedad por mes, contra el 4,15% del valor total del contrato que cobra una inmobiliaria en Buenos Aires, con un costo medido de unos 0,24 ADA (~USD 0,03) por cobro on-chain. Más allá del contrato, lo que nos entusiasmó fue construir el historial verificable que después podría consumir un banco, una aseguradora o una plataforma de scoring. Lo construimos juntos: dos ingenieros, unos días intensos de hackathon y la misma obsesión por decir exactamente qué hace y qué no hace el protocolo. Esa honestidad fue la parte más divertida de hacerlo con Gonzalo, y por eso este proyecto ocupa un lugar especial en mi portfolio.",
    "projects.rentchain.date": "2026",
    "projects.dental.title": "Nordental Pilar — Plataforma Dental",
    "projects.dental.description":
      "Sitio editorial para Nordental Pilar, el consultorio de implantología dental del Dr. Oscar Alberto Canguillen en Pilar, Buenos Aires: tratamientos, protocolo de implantes en cuatro etapas, galería del consultorio, FAQ y turnos por WhatsApp.",
    "projects.dental.longDescription":
      "Nordental Pilar es la casa digital del consultorio odontológico del Dr. Oscar Alberto Canguillen en Pilar, Buenos Aires. El sitio tenía que presentar la implantología dental con el mismo cuidado que la consulta: más de 20 años de trayectoria en Pilar, 12 años dedicados a los implantes y formación en la Facultad de Odontología de la UNLP, explicados sin tecnicismos innecesarios ni promesas de marketing genéricas.\n\nLa dirección creativa se apoya en una idea simple: 'implantes dentales, pensados al milímetro'. Combiné una tipografía serif editorial con una paleta contenida de papel cálido, tinta verde profunda y un único acento terracota, y la acompañé con una ilustración técnica propia que muestra corona, pilar, implante de titanio y hueso maxilar. Cada elemento visual cumple una función: explicar el tratamiento y bajar la ansiedad antes de la primera consulta.\n\nEl sitio recorre el criterio detrás de cada caso, el protocolo Nordental de cuatro etapas (evaluación y diagnóstico, colocación, osteointegración y corona definitiva) como tabs accesibles, todos los tratamientos (implantología, odontología general, endodoncia, periodoncia y estética dental), la trayectoria del doctor, los espacios del consultorio y una FAQ práctica. El turno queda a un toque por WhatsApp, con dirección, horarios, cobertura y medios de pago al pie.\n\nConstruido con Next.js y desplegado en Vercel, el sitio es responsive desde celulares chicos hasta pantallas grandes, usa secciones semánticas y controles accesibles por teclado, e incluye metadata de SEO local para Pilar. Diseñé y construí el nuevo sitio de punta a punta, reemplazando la versión anterior y su video de demo por la experiencia que está online hoy.",
    "projects.dental.date": "2026",
    "projects.project1.title": "Sitio Web de Subastas",
    "projects.project1.description":
      "Plataforma de ofertas en tiempo real con WebSockets para actualizaciones en vivo, autenticación de usuarios, diseño responsivo y experiencia UX/UI mejorada construida con Django.",
    "projects.project1.longDescription":
      "Este sitio web de subastas es una plataforma integral que permite a los usuarios crear listados, realizar ofertas y participar en subastas en tiempo real. La aplicación utiliza WebSockets para proporcionar actualizaciones instantáneas sobre la actividad de ofertas sin necesidad de actualizar la página, creando una experiencia de usuario dinámica y atractiva.\n\nLas características clave incluyen autenticación y autorización de usuarios, notificaciones en tiempo real, diseño responsivo para todo tipo de dispositivos y una interfaz de administración intuitiva para gestionar listados y usuarios. La plataforma también incluye un sistema robusto de búsqueda y filtrado, permitiendo a los usuarios encontrar fácilmente artículos de interés.\n\nEl frontend se construyó con HTML, CSS y JavaScript, con un enfoque en crear una interfaz accesible y fácil de usar. El backend se desarrolló utilizando Django, con SQLite como base de datos. Los WebSockets se implementaron utilizando Django Channels para habilitar la funcionalidad en tiempo real.\n\nEste proyecto demuestra mi capacidad para construir aplicaciones web complejas e interactivas con un enfoque en la experiencia del usuario y la funcionalidad en tiempo real.",
    "projects.project1.date": "2024",
    "projects.project2.title": "Sistema de Gestión de Tickets",
    "projects.project2.description":
      "Plataforma web full-stack con autenticación, operaciones CRUD y panel de administración usando Django y React.",
    "projects.project2.longDescription":
      "El Sistema de Gestión de Tickets es una solución integral diseñada para agilizar el proceso de creación, seguimiento y resolución de tickets de soporte. Esta aplicación full-stack combina el poder de Django en el backend con React en el frontend para ofrecer una experiencia de usuario perfecta.\n\nEl sistema cuenta con un sistema de autenticación robusto con control de acceso basado en roles, permitiendo diferentes niveles de acceso para administradores, personal de soporte y usuarios finales. Los usuarios pueden crear tickets, adjuntar archivos, añadir comentarios y seguir el estado de sus solicitudes en tiempo real.\n\nEl panel de administración proporciona herramientas potentes para gestionar tickets, incluyendo capacidades de asignación, configuración de prioridades, categorización e informes detallados. El dashboard ofrece información de un vistazo sobre volúmenes de tickets, tiempos de resolución y métricas de rendimiento del personal.\n\nEl frontend se construyó con React y Bootstrap, creando una interfaz responsiva e intuitiva que funciona en todos los dispositivos. El backend aprovecha el potente ORM de Django y el framework REST para proporcionar una API segura y escalable.\n\nEste proyecto muestra mi capacidad para construir aplicaciones complejas y basadas en datos con interfaces de usuario sofisticadas y sistemas backend robustos.",
    "projects.project2.date": "2024",
    "projects.project3.title": "Mundo Figus Store",
    "projects.project3.description":
      "Plataforma e-commerce full-stack orientada a SEO, diseñada para escalar ventas online y adquisición orgánica.",
    "projects.project3.longDescription":
      "Mundo Figus Store — Full-Stack E-commerce Platform\n\nDesigned and developed a scalable, SEO-driven e-commerce platform for a retail client seeking to expand market reach and increase online sales through organic traffic growth. Built the entire solution end-to-end, acting as Full-Stack Engineer + DevOps Owner.\n\nCore Responsibilities\n\nArchitected a production-grade platform using Next.js, NestJS, PostgreSQL, Docker, and automated CI/CD pipelines.\n\nEngineered an SEO-first storefront with server-side rendering, indexable dynamic pages, metadata optimization, fast load times, and search-friendly product architecture.\n\nDeveloped secure backend services with JWT authentication, role-based admin access, REST APIs, and robust business logic.\n\nModeled and implemented a relational database supporting thousands of products, orders, customers, stock management, and transactional workflows.\n\nIntegrated Mercado Pago payment processing and custom shipping flows.\n\nBuilt advanced e-commerce features: cart, checkout, search, filtering, order history, admin dashboard, stock control, promotions, and catalog management.\n\nDeployed and maintained infrastructure on a private VPS using Nginx, containers, and automated release workflows.\n\nEngineering Highlights\n\nImplemented queue-based processing to handle concurrent order volume safely and prevent race conditions during peak demand.\n\nOptimized platform performance, scalability, and maintainability for long-term growth.\n\nDelivered a business-focused system capable of scaling both technically and commercially.\n\nOutcome\n\nA high-performance online store positioned for growth through SEO acquisition, operational efficiency, and scalable architecture.",
    "projects.project3.date": "2026",
    "projects.project4.title": "App Móvil MundoFigus",
    "projects.project4.description":
      "App móvil nativa para el negocio de álbumes de figuritas de Mundo Figus: catálogo de álbumes, control de qué figuritas tenés y cuáles te faltan, y compra o intercambio de las que faltan con carrito y checkout integrados.",
    "projects.project4.longDescription":
      "App Móvil MundoFigus — App nativa de comercio de álbumes de figuritas\n\nConstruí la app móvil para Mundo Figus, un negocio de álbumes de figuritas, cubriendo todo el journey del cliente: descubrir el catálogo, trackear la colección y comprar o intercambiar las figuritas que faltan.\n\nApp móvil (Flutter / Dart)\nApp cross-platform construida con Flutter y Dart, con Riverpod para el manejo de estado, GoRouter para la navegación y flutter_secure_storage para guardar los tokens de autenticación en el dispositivo. La UI incluye el catálogo de álbumes por año de lanzamiento, el detalle del álbum con grilla numerada de figuritas (tenida / faltante / recién conseguida) y el carrito con subtotal, total y checkout.\n\nBackend (FastAPI / PostgreSQL)\nAPI REST con FastAPI, modelos SQLAlchemy y migraciones Alembic sobre PostgreSQL, Redis para caché y jobs en background con Celery, Mercado Pago para pagos y Firebase Cloud Messaging para notificaciones push y actualizaciones in-app.\n\nPanel de administración (React / TypeScript)\nPanel web para administrar álbumes, stock y órdenes, construido con React, TypeScript, Vite, Material UI y React Query.\n\nInfraestructura\nDocker Compose orquestando la API, PostgreSQL y Redis detrás de Nginx, con pipelines de CI/CD en Codemagic que generan Android App Bundles firmados y actualizaciones automáticas in-app.",
    "projects.project4.date": "2025",
    "projects.liveDemo": "Demo en Vivo",
    "projects.viewCode": "Ver Código",
    "projects.viewDetails": "Ver Detalles",
    "projects.backToProjects": "Volver a Proyectos",
    "projects.technologies": "Tecnologías Utilizadas",
    "projects.projectGallery": "Galería del Proyecto",
    "projects.demoVideo": "Video de Demostración",
    "projects.description": "Descripción",

    // Achievements
    "achievements.title": "Logros",
    "achievements.subtitle": "Reconocimientos y logros",
    "achievements.achievement1.title": "Argentina Programa – #SéProgramar",
    "achievements.achievement1.description": "Certificación en programación Ruby y JavaScript",
    "achievements.achievement2.title": "Lenguaje C de 0 a Experto",
    "achievements.achievement2.description": "Curso completo de programación en C",
    "achievements.achievement3.title": "Microsoft & Fundación – Fundamentos de C#",
    "achievements.achievement3.description": "Certificación en fundamentos de programación C#",
    "achievements.achievement4.title": "Programas Junior Achievement",
    "achievements.achievement4.description": "#YoPuedoProgramar, Plan Your Future & Personal Finance",
    "achievements.achievement5.title": "Inglés Autodidacta",
    "achievements.achievement5.description": "Alcancé nivel bilingüe mediante estudio autodidacta",

    // Contact
    "contact.title": "Contacto",
    "contact.subtitle": "Pongámonos en contacto",
    "contact.info": "Información de Contacto",
    "contact.location": "Ubicación",
    "contact.email": "Correo",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.collaborate": "¿Listo para colaborar?",
    "contact.emailMe": "Envíame un Email",
    "contact.copyright": "Todos los derechos reservados.",
  },
  pt: {
    "nav.skills": "Habilidades",
    "nav.experience": "Experiência",
    "nav.education": "Educação",
    "nav.certifications": "Certificações",
    "nav.global": "Global",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",
    "projects.rentchain.title": "RentChain — Escrow de Aluguel na Cardano",
    "projects.rentchain.description":
      "Protocolo de aluguel na Cardano: escrow do depósito de segurança, cobrança de aluguel com recibos imutáveis e resolução de disputas 2-de-3, construído no Cardano DevX Hackathon 2026 com Gonzalo Ranieri, sócio e amigo pessoal de longa data.",
    "projects.rentchain.longDescription":
      "O RentChain nasceu em dezembro de 2026, durante o Cardano DevX Hackathon, de uma conversa entre Gonzalo Ranieri e eu. Gonzalo é sócio e amigo pessoal de muitos anos; há tempos queríamos construir algo juntos que fosse além de mais um CRUD. A proposta do hackathon era sobre ativos do mundo real e tokenização, e vimos uma lacuna concreta: um aluguel residencial movimenta três fluxos de dinheiro — depósito de segurança, aluguel mensal e disputas — e hoje os três dependem da boa-fé de uma pessoa e de uma conversa no WhatsApp.\n\nHoje a imobiliária ou o proprietário retém o depósito misturado ao próprio capital, o histórico de pagamentos vive em um chat e 'estar inadimplente' é uma opinião, não um fato. O inquilino não consegue provar que pagou; o proprietário não consegue provar que não recebeu. Não queríamos decidir a validade legal do contrato nem fingir que um smart contract julga se alguém danificou uma parede: isso exige arbitragem humana. Queríamos mover a camada de execução do dinheiro para regras determinísticas que ambas as partes podem verificar.\n\nConstruímos um monorepo com três validadores Plutus V3 em Aiken: deposit_escrow cobre o ciclo do depósito, liberação, devolução e disputa; payment_schedule é uma política de cunhagem one-shot que cria um token de cronograma a partir de um UTxO semente; e payment gasta e estende o estado. A camada off-chain em TypeScript com MeshJS expõe PaymentContract e DepositEscrowContract, e o blueprint CIP-57 é o único contrato entre on-chain e off-chain. As regras estão em spec/ (escrow.md, payment.md, dispute.md e giftcard.md) e evoluem junto com o código.\n\nCada regra falha fechada: o pagamento exige gastar um UTxO do inquilino, o valor e o asset exatos, outputs de aluguel marcados com o OutputReference do próprio cronograma (anti dupla satisfação), paid_at dentro da validade da transação (no máximo dez minutos) e o próximo datum derivado do anterior, tornando impossível apagar ou reordenar recibos. Qualquer pessoa pode sinalizar inadimplência sem mover fundos. Se as partes discordarem, StartDispute congela o depósito sem movê-lo e ResolveDispute o paga com duas de três assinaturas — proprietário, inquilino e um árbitro cujo key hash é parâmetro do validador, não campo do datum, para que quem abre o escrow não escolha o terceiro da própria disputa.\n\nO frontend em Vite, React e TypeScript segue uma direção visual própria: 'um instrumento de ledger, não um dashboard'. Canvas índigo profundo com grade de 56px, dinheiro em dourado, protocolo em violeta, links de cadeia em azul-céu e dados on-chain em um subset self-hosted de Iosevka (48 KB em dois pesos). As consolas de inquilino e proprietário leem o aluguel ao vivo da Cardano, conectam via CIP-30, explicam cada termo com um glossário acessível e têm estados vazios, de carregamento e de erro desenhados; o contraste foi medido e os alvos de toque têm 44px.\n\nUma auditoria de integração e segurança encontrou um risco real de dupla satisfação no escrow, reproduziu-o com testes do validador e o fechou com a tag por OutputReference. O repositório registra 109 checks de Aiken, 51 testes off-chain em nove arquivos, a suíte Vitest do frontend e um round-trip real no devnet local. Na preprod publicamos endereços dos scripts, policy IDs e hashes de transação, além de um script que recalcula esses valores a partir do blueprint e os verifica contra a cadeia. E, por ser um projeto de hackathon, dizemos o que ele não tem: usuários pagantes ou receita, oráculo de danos, caminho CloseSchedule e onboarding de carteiras para usuários não cripto; o histórico on-chain cresce dentro do datum, uma dívida conhecida com plano registrado de indexer/raiz de Merkle.\n\nO modelo de negócio mira o proprietário: 1–2% do aluguel mensal ou US$ 10 por imóvel/mês, contra os 4,15% do valor total do contrato cobrados por uma imobiliária em Buenos Aires, com custo medido de cerca de 0,24 ADA (~US$ 0,03) por cobrança on-chain. Mais do que o contrato, nos empolgou construir o histórico verificável que um banco, uma seguradora ou um sistema de scoring poderá consumir. Fizemos juntos: dois engenheiros, dias intensos de hackathon e a mesma obsessão por dizer exatamente o que o protocolo faz e o que não faz. Essa honestidade foi a parte mais divertida de construir com Gonzalo, e é por isso que este projeto tem um lugar especial no meu portfólio.",
    "projects.rentchain.date": "2026",
    "projects.dental.title": "Nordental Pilar — Plataforma Odontológica",
    "projects.dental.description":
      "Site editorial para a Nordental Pilar, o consultório de implantodontia do Dr. Oscar Alberto Canguillen em Pilar, Buenos Aires: tratamentos, protocolo de implantes em quatro etapas, galeria do consultório, FAQ e agendamento por WhatsApp.",
    "projects.dental.longDescription":
      "Nordental Pilar é a casa digital do consultório odontológico do Dr. Oscar Alberto Canguillen em Pilar, Buenos Aires. O site precisava apresentar a implantodontia com o mesmo cuidado da consulta: mais de 20 anos de prática em Pilar, 12 anos dedicados a implantes dentários e formação na Faculdade de Odontologia da UNLP, explicados sem jargão clínico nem promessas genéricas de marketing.\n\nA direção criativa parte de uma ideia simples: 'implantes planejados ao milímetro'. Combinei uma tipografia serifada editorial com uma paleta contida de papel quente, tinta verde profunda e um único acento terracota, apoiada por uma ilustração técnica própria com coroa, pilar, implante de titânio e osso maxilar. Cada elemento visual tem uma função: explicar o tratamento e reduzir a ansiedade antes da primeira consulta.\n\nO site apresenta o critério por trás de cada caso, o protocolo Nordental de quatro etapas (avaliação e diagnóstico, colocação, osseointegração e coroa definitiva) como abas acessíveis, todos os tratamentos (implantodontia, odontologia geral, endodontia, periodontia e estética dental), a trajetória do dentista, os espaços do consultório e um FAQ prático. O agendamento fica a um toque pelo WhatsApp, com endereço, horários, cobertura e formas de pagamento no rodapé.\n\nConstruído com Next.js e publicado na Vercel, o site é responsivo de celulares pequenos a telas grandes, usa seções semânticas e controles acessíveis por teclado, e inclui metadados de SEO local para Pilar. Desenhei e construí o novo site de ponta a ponta, substituindo a versão anterior e seu vídeo de demonstração pela experiência atual.",
    "projects.dental.date": "2026",
    "projects.project1.title": "Site de Leilões",
    "projects.project1.description":
      "Plataforma de lances em tempo real com WebSockets, autenticação de usuários e design responsivo em Django.",
    "projects.project1.longDescription":
      "Esta plataforma de leilões permite criar anúncios, enviar lances e acompanhar atualizações em tempo real com WebSockets.\n\nInclui autenticação e autorização, notificações ao vivo, UI responsiva e um painel administrativo para gestão de anúncios e usuários.\n\nO sistema foi desenvolvido com foco em experiência de usuário, desempenho e escalabilidade para ambientes de alta concorrência.",
    "projects.project1.date": "2024",
    "projects.project2.title": "Sistema de Gestão de Tickets",
    "projects.project2.description":
      "Plataforma full-stack com autenticação, operações CRUD e painel administrativo com Django e React.",
    "projects.project2.longDescription":
      "O sistema centraliza a criação, acompanhamento e resolução de tickets de suporte.\n\nPossui controle de acesso por papéis, comentários, anexos, histórico e painéis de monitoramento operacional.\n\nA aplicação combina backend robusto com interface responsiva para equipes de suporte e gestão.",
    "projects.project2.date": "2024",
    "projects.project3.title": "Mundo Figus Store",
    "projects.project3.description":
      "Plataforma e-commerce full-stack orientada a SEO para escalar vendas online e aquisição orgânica.",
    "projects.project3.longDescription":
      "Mundo Figus Store — Plataforma E-commerce Full-Stack\n\nProjetei e desenvolvi uma plataforma escalável orientada a SEO para ampliar alcance comercial e vendas online.\n\nArquitetura com Next.js, NestJS, PostgreSQL, Docker e CI/CD automatizado, com storefront SSR, páginas indexáveis e performance otimizada.\n\nImplementei autenticação JWT, painel administrativo por papéis, integrações de pagamento e fluxos de checkout, estoque e logística.\n\nResultado: loja de alto desempenho pronta para crescimento técnico e comercial.",
    "projects.project3.date": "2026",
    "projects.project4.title": "App Móvel MundoFigus",
    "projects.project4.description":
      "Aplicativo mobile nativo para o negócio de álbuns de figurinhas da Mundo Figus: catálogo de álbuns, controle de quais figurinhas você tem e quais faltam, e compra ou troca das que faltam com carrinho e checkout integrados.",
    "projects.project4.longDescription":
      "App Móvel MundoFigus — aplicativo nativo de comércio de álbuns de figurinhas\n\nConstruí o aplicativo mobile da Mundo Figus, um negócio de álbuns de figurinhas, cobrindo toda a jornada do cliente: descobrir o catálogo, acompanhar a coleção e comprar ou trocar as figurinhas que faltam.\n\nApp mobile (Flutter / Dart)\nApp cross-platform feito em Flutter e Dart, com Riverpod para gerenciamento de estado, GoRouter para navegação e flutter_secure_storage para guardar os tokens de autenticação no dispositivo. A UI inclui o catálogo de álbuns por ano de lançamento, o detalhe do álbum com grid numerado de figurinhas (tem / falta / acabou de conseguir) e o carrinho com subtotal, total e checkout.\n\nBackend (FastAPI / PostgreSQL)\nAPI REST com FastAPI, modelos SQLAlchemy e migrações Alembic sobre PostgreSQL, Redis para cache e jobs em background com Celery, Mercado Pago para pagamentos e Firebase Cloud Messaging para push notifications e updates in-app.\n\nPainel administrativo (React / TypeScript)\nPainel web para gerenciar álbuns, estoque e pedidos, feito com React, TypeScript, Vite, Material UI e React Query.\n\nInfraestrutura\nDocker Compose orquestrando a API, PostgreSQL e Redis atrás do Nginx, com pipelines de CI/CD no Codemagic gerando Android App Bundles assinados e updates in-app automáticos.",
    "projects.project4.date": "2025",
    "projects.liveDemo": "Demo ao Vivo",
    "projects.viewCode": "Ver Código",
    "projects.viewDetails": "Ver Detalhes",
    "projects.backToProjects": "Voltar aos Projetos",
    "projects.technologies": "Tecnologias Utilizadas",
    "projects.projectGallery": "Galeria do Projeto",
    "projects.demoVideo": "Vídeo de Demonstração",
    "projects.description": "Descrição",
  },
  ru: {
    "nav.skills": "Навыки",
    "nav.experience": "Опыт",
    "nav.education": "Образование",
    "nav.certifications": "Сертификаты",
    "nav.global": "Международно",
    "nav.projects": "Проекты",
    "nav.contact": "Контакты",
    "projects.rentchain.title": "RentChain — арендный escrow на Cardano",
    "projects.rentchain.description":
      "Протокол аренды на Cardano: escrow страхового депозита, сбор аренды с неизменяемыми квитанциями и разрешение споров 2-из-3. Создан на Cardano DevX Hackathon 2026 вместе с Гонсало Раньери (Gonzalo Ranieri) — партнёром и давним личным другом.",
    "projects.rentchain.longDescription":
      "RentChain родился в декабре 2026 года на Cardano DevX Hackathon из разговора между Гонсало Раньери и мной. Гонсало — партнёр и близкий личный друг уже много лет; мы давно хотели вместе построить что-то большее, чем очередное CRUD-приложение. Задача хакатона была про реальные активы и токенизацию, и мы увидели конкретный разрыв: жилая аренда двигает три денежных потока — страховой депозит, ежемесячную аренду и споры, — и сегодня все три зависят от добросовестности одного человека и переписки в WhatsApp.\n\nСегодня агентство или собственник держит депозит вперемешку с собственным капиталом, история платежей живёт в чате, а «есть просрочка» — мнение, а не факт. Арендатор не может доказать, что заплатил; собственник — что не получил. Мы не пытались решать юридическую силу договора или делать вид, что смарт-контракт может судить, сломал ли кто-то стену: для этого нужно человеческое арбитражное решение. Мы хотели перенести слой исполнения денег на детерминированные правила, которые обе стороны могут проверить.\n\nМы построили монорепозиторий с тремя валидаторами Plutus V3 на Aiken: deposit_escrow отвечает за жизненный цикл депозита, освобождение, возврат и спор; payment_schedule — это one-shot политика чеканки, создающая токен графика из seed-UTxO; payment тратит и расширяет состояние. Off-chain слой на TypeScript с MeshJS предоставляет PaymentContract и DepositEscrowContract, а CIP-57 blueprint — единственный контракт между on-chain и off-chain. Правила описаны в spec/ (escrow.md, payment.md, dispute.md и giftcard.md) и живут вместе с кодом.\n\nКаждое правило спроектировано так, чтобы отказывать закрыто: платёж требует потратить UTxO арендатора, точную сумму и актив, привязывает выходы аренды к собственному OutputReference графика (защита от двойного удовлетворения), держит paid_at внутри окна валидности транзакции (не более десяти минут) и выводит следующий datum из предыдущего, поэтому удалить или переставить квитанции невозможно. Просрочку может отметить любой, не двигая средства. Если стороны не договорились, StartDispute замораживает депозит на месте, а ResolveDispute выплачивает его при двух подписях из трёх — собственника, арендатора и арбитра, чей key hash является параметром валидатора, а не полем datum, поэтому создатель escrow не может выбрать третьего участника собственного спора.\n\nФронтенд на Vite, React и TypeScript следует намеренному визуальному направлению: «инструмент учёта, а не дашборд». Глубокий индиго-холст с сеткой 56px, деньги золотом, протокол фиолетовым, ссылки на цепь небесно-голубым, а все цепные значения — в self-hosted subset Iosevka (48 КБ на два начертания). Консоли арендатора и собственника читают аренду в реальном времени из Cardano, подключают кошелёк CIP-30, объясняют каждый термин через доступный глоссарий и имеют продуманные пустые, загрузочные и ошибочные состояния; контраст измерен, цели касания — 44px. Приложение работает с preprod через Blockfrost-совместимый провайдер или с локальной цепью Yaci DevKit, используя те же билдеры, что и тесты.\n\nМы провели интеграционный и security-аудит: он нашёл реальный риск двойного удовлетворения в escrow, воспроизвёл его тестами валидатора и закрыл привязкой выплаты к OutputReference. В репозитории зафиксированы 109 Aiken-проверок, 51 off-chain тест в девяти файлах, Vitest-набор фронтенда и живой round-trip на devnet. На preprod опубликованы адреса скриптов, policy ID и хэши транзакций, а также скрипт, который пересчитывает эти значения из blueprint и сверяет с цепью. И поскольку это хакатонный проект, мы прямо говорим о том, чего нет: платящих пользователей и выручки, оракула ущерба, пути CloseSchedule и онбординга кошельков для не-крипто пользователей; история в datum растёт, это известный долг с зафиксированным планом indexer/Merkle-root.\n\nБизнес-модель нацелена на собственника: 1–2% месячной аренды или $10 за объект в месяц против 4,15% от общей стоимости договора, которые берёт агентство в Буэнос-Айресе, при измеренной стоимости около 0,24 ADA (~$0,03) за on-chain сбор. Помимо контракта нас вдохновляло создать проверяемую историю, которую затем сможет использовать банк, страховщик или скоринговая платформа. Мы сделали это вместе: два инженера, несколько насыщенных дней хакатона и одна и та же одержимость честно говорить, что протокол делает, а чего не делает. Эта честность стала самой увлекательной частью работы с Гонсало — и поэтому проект занимает особое место в моём портфолио.",
    "projects.rentchain.date": "2026",
    "projects.dental.title": "Nordental Pilar — стоматологическая платформа",
    "projects.dental.description":
      "Редакционный сайт клиники Nordental Pilar — стоматологической имплантологии доктора Оскара Альберто Кангильена (Dr. Oscar Alberto Canguillen) в Пиларе, Буэнос-Айрес: лечение, четырёхэтапный протокол имплантации, галерея клиники, FAQ и запись через WhatsApp.",
    "projects.dental.longDescription":
      "Nordental Pilar — онлайн-дом стоматологической практики доктора Оскара Альберто Кангильена в Пиларе, Буэнос-Айрес. Сайт должен был представить имплантологию с той же тщательностью, что и сама консультация: более 20 лет практики в Пиларе, 12 лет имплантологии и обучение на стоматологическом факультете UNLP, без лишнего клинического жаргона и общих маркетинговых обещаний.\n\nТворческое направление строится вокруг простой идеи: «импланты, продуманные до миллиметра». Я соединил редакционную антикву с сдержанной палитрой тёплой бумаги, глубоких зелёно-чёрных чернил и одного терракотового акцента, а историю поддержал собственной технической иллюстрацией с коронкой, абатментом, титановым имплантом и верхнечелюстной костью. Каждый визуальный элемент выполняет задачу: объяснить лечение и снизить тревогу до первого визита.\n\nСайт проводит через критерий выбора решения, четырёхэтапный протокол Nordental (диагностика, установка, остеоинтеграция и постоянная коронка) в виде доступных вкладок, все направления лечения (имплантология, общая стоматология, эндодонтия, пародонтология и эстетика), биографию врача, пространство клиники и практичный FAQ. Запись в один клик через WhatsApp, с адресом, часами работы, страховкой и способами оплаты внизу страницы.\n\nСайт собран на Next.js и развёрнут на Vercel, адаптируется от небольших телефонов до широких экранов, использует семантические секции и доступные с клавиатуры контролы, а также локальные SEO-метаданные для Пилара. Я спроектировал и собрал новый сайт end-to-end, заменив предыдущую версию и демо-видео актуальным онлайн-опытом.",
    "projects.dental.date": "2026",
    "projects.project1.title": "Аукционная Платформа",
    "projects.project1.description":
      "Платформа для ставок в реальном времени с WebSockets, аутентификацией пользователей и адаптивным интерфейсом на Django.",
    "projects.project1.longDescription":
      "Платформа позволяет создавать лоты, делать ставки и получать обновления в реальном времени через WebSockets.\n\nРеализованы аутентификация и авторизация, live-уведомления, адаптивный интерфейс и админ-панель для управления лотами и пользователями.\n\nПроект ориентирован на UX, производительность и устойчивость под высокой нагрузкой.",
    "projects.project1.date": "2024",
    "projects.project2.title": "Система Управления Тикетами",
    "projects.project2.description":
      "Full-stack платформа с аутентификацией, CRUD-операциями и административной панелью на Django и React.",
    "projects.project2.longDescription":
      "Система упрощает создание, отслеживание и закрытие тикетов поддержки.\n\nПоддерживает ролевой доступ, комментарии, вложения, историю изменений и аналитические панели.\n\nРешение сочетает надежный backend и удобный адаптивный интерфейс для команд поддержки.",
    "projects.project2.date": "2024",
    "projects.project3.title": "Mundo Figus Store",
    "projects.project3.description":
      "Full-stack e-commerce платформа с SEO-фокусом для масштабирования онлайн-продаж и органического трафика.",
    "projects.project3.longDescription":
      "Mundo Figus Store — Full-Stack E-commerce Платформа\n\nЯ спроектировал и реализовал масштабируемую e-commerce платформу с упором на SEO для роста онлайн-продаж.\n\nАрхитектура построена на Next.js, NestJS, PostgreSQL, Docker и автоматизированном CI/CD, включая SSR-витрину и индексируемые динамические страницы.\n\nРеализованы JWT-аутентификация, ролевой админ-доступ, платежная интеграция, корзина, checkout, управление каталогом и складом.\n\nРезультат: производительная система, готовая к техническому и коммерческому росту.",
    "projects.project3.date": "2026",
    "projects.project4.title": "Мобильное приложение MundoFigus",
    "projects.project4.description":
      "Нативное мобильное приложение для бизнеса альбомов со стикерами Mundo Figus: каталог альбомов, учёт того, какие стикеры уже есть и какие ещё нужны, а также покупка и обмен недостающих с корзиной и оформлением заказа.",
    "projects.project4.longDescription":
      "Мобильное приложение MundoFigus — нативное приложение для торговли альбомами со стикерами\n\nСоздал мобильное приложение для Mundo Figus, бизнеса альбомов со стикерами, покрывающее весь путь клиента: знакомство с каталогом, ведение коллекции и покупка или обмен недостающих стикеров.\n\nМобильное приложение (Flutter / Dart)\nКроссплатформенное приложение на Flutter и Dart: Riverpod для управления состоянием, GoRouter для навигации и flutter_secure_storage для хранения токенов авторизации на устройстве. Интерфейс включает каталог альбомов по году выпуска, детальную страницу альбома с нумерованной сеткой стикеров (есть / нет / только что получил) и корзину с subtotal, итогом и checkout.\n\nBackend (FastAPI / PostgreSQL)\nREST API на FastAPI, модели SQLAlchemy и миграции Alembic поверх PostgreSQL, Redis для кэширования и фоновых задач с Celery, Mercado Pago для платежей и Firebase Cloud Messaging для push-уведомлений и обновлений в приложении.\n\nАдмин-панель (React / TypeScript)\nВеб-панель для управления альбомами, складом и заказами на React, TypeScript, Vite, Material UI и React Query.\n\nИнфраструктура\nDocker Compose orchestrates API, PostgreSQL и Redis за Nginx, с CI/CD-пайплайнами в Codemagic, собирающими подписанные Android App Bundles и автоматические обновления в приложении.",
    "projects.project4.date": "2025",
    "projects.liveDemo": "Live Демо",
    "projects.viewCode": "Исходный код",
    "projects.viewDetails": "Подробнее",
    "projects.backToProjects": "Назад к Проектам",
    "projects.technologies": "Использованные Технологии",
    "projects.projectGallery": "Галерея Проекта",
    "projects.demoVideo": "Демо Видео",
    "projects.description": "Описание",
  },
  zh: {
    "nav.skills": "技能",
    "nav.experience": "经验",
    "nav.education": "教育",
    "nav.certifications": "证书",
    "nav.global": "国际化",
    "nav.projects": "项目",
    "nav.contact": "联系",
    "projects.rentchain.title": "RentChain — Cardano 租赁托管协议",
    "projects.rentchain.description":
      "基于 Cardano 的租赁协议：押金托管、带不可变收据的租金收取，以及 2-of-3 争议解决。在 Cardano DevX Hackathon 2026 中与合伙人兼多年好友 Gonzalo Ranieri 共同完成。",
    "projects.rentchain.longDescription":
      "RentChain 诞生于 2026 年 12 月的 Cardano DevX Hackathon，源自我与 Gonzalo Ranieri 的一次交谈。Gonzalo 是我的合伙人和多年的挚友；我们一直想一起做点不只是又一个 CRUD 的东西。黑客松的主题是现实世界资产与代币化，而我们看到了一个具体的空白：一套住宅租赁涉及三笔资金流——押金、每月租金和争议——今天这三者都依赖某个人的善意和一个 WhatsApp 聊天线程。\n\n今天，中介或房东把押金与自己的资金混在一起，支付历史留在聊天记录里，而“是否拖欠”只是观点而非事实。租客证明不了自己付过钱，房东也证明不了没收到钱。我们并不想裁定租约的法律效力，也不假装智能合约能判断谁弄坏了墙——那需要人工仲裁。我们想把资金的执行层搬到双方都能验证的确定性规则上。\n\n我们用 Aiken 构建了三个 Plutus V3 验证器：deposit_escrow 负责押金的生命周期、释放、退还与争议；payment_schedule 是 one-shot 铸造策略，从种子 UTxO 生成租约计划 token；payment 则消费并扩展状态。基于 MeshJS 的 TypeScript 链下层暴露 PaymentContract 与 DepositEscrowContract，CIP-57 blueprint 是链上与链下之间唯一的契约。协议规则写在 spec/ 中（escrow.md、payment.md、dispute.md、giftcard.md），与代码同步演进。\n\n每条规则都按“失败即关闭”设计：支付必须花费租客拥有的 UTxO、携带精确金额与资产、把租金输出绑定到该计划自身的 OutputReference（防止双重满足）、把 paid_at 限制在交易有效期内（最多十分钟）以防倒签，并由前一个 datum 推导下一个 datum，因此收据无法删除或重排。任何人都可以标记逾期而不移动资金。若双方无法达成一致，StartDispute 会在原地冻结押金，ResolveDispute 在三人中两人签名后支付——房东、租客和一名仲裁人，而仲裁人的 key hash 是验证器参数而非 datum 字段，所以创建 escrow 的人无法挑选自己争议中的第三方。\n\nVite、React 与 TypeScript 前端遵循明确的视觉方向：“账本仪器，而不是仪表盘”。深靛蓝画布配 56px 网格，金钱用金色、协议用紫色、链上链接用天蓝色，所有链上数值使用自托管 Iosevka 子集（两个字重共 48 KB）。租客与房东控制台实时读取 Cardano 上的租约、支持 CIP-30 钱包连接、用通俗术语表解释每个概念，并设计了空状态、加载状态与错误状态；对比度经过实测，触控目标为 44px。应用可通过兼容 Blockfrost 的提供方连接 preprod，或连接本地 Yaci DevKit 链，并复用测试中的同一套交易构建器。\n\n我们还做了一次集成与安全审计，发现 escrow 中真实存在的双重满足风险，用验证器测试复现，并通过按 OutputReference 标记付款输出将其关闭。仓库记录了 109 项 Aiken 检查、九个文件中的 51 项链下测试、前端 Vitest 套件以及本地 devnet 的完整往返流程。在 preprod 上发布了脚本地址、policy ID 与交易哈希，并附带一个从 blueprint 重算这些值并与链上核对的脚本。作为黑客松项目，我们也直说它没有什么：付费用户或收入、损坏判定预言机、CloseSchedule 路径，以及面向非加密用户的钱包引导；链上历史会随 datum 增长，这是已记录的已知债务，并写明了 indexer/Merkle 根方案。\n\n商业模式面向房东：每月租金的 1–2% 或每套房每月 10 美元，对比布宜诺斯艾利斯中介按 24 个月合同总价收取的 4.15%；链上单次租金归集的实测成本约 0.24 ADA（约 0.03 美元）。除了合约本身，更让我们兴奋的是构建一份可验证的历史，供银行、保险公司或评分平台后续使用。我们一起完成了它——两名工程师、几天高强度的黑客松，以及同样执着于准确说明协议做了什么、没做什么。这份坦诚是我和 Gonzalo 一起打造它时最有趣的部分，也是这个项目在我作品集中占据特别位置的原因。",
    "projects.rentchain.date": "2026",
    "projects.dental.title": "Nordental Pilar — 牙科诊所平台",
    "projects.dental.description":
      "为布宜诺斯艾利斯省皮拉尔市 Nordental Pilar 口腔种植诊所（Dr. Oscar Alberto Canguillen）打造的品牌网站：诊疗项目、四步种植流程、诊所空间、常见问题与 WhatsApp 预约。",
    "projects.dental.longDescription":
      "Nordental Pilar 是 Oscar Alberto Canguillen 医生位于布宜诺斯艾利斯省皮拉尔市的口腔诊所的线上门户。网站需要以与面诊同样严谨的方式呈现种植牙：在皮拉尔超过 20 年的执业经验、12 年专注于种植牙，以及 UNLP 牙科学院的专业背景，用清晰易懂的语言表达，而非堆砌术语或空泛的营销承诺。\n\n创意方向围绕一个简单的想法展开：“以毫米为单位设计的种植牙”。我将编辑风格的衬线字体与克制的配色结合：暖纸色、深墨绿色，以及唯一的陶土色点缀，并配以定制技术插画，展示牙冠、基台、钛合金种植体与上颌骨。每个视觉元素都有明确职责：解释治疗过程，并缓解患者第一次就诊前的紧张。\n\n网站依次呈现诊疗理念、Nordental 四步种植流程（评估与诊断、植入、骨结合、最终牙冠）的无障碍标签页、完整诊疗项目（种植、综合牙科、根管治疗、牙周治疗与牙齿美学）、医生履历、诊所空间以及实用 FAQ。通过 WhatsApp 一键预约，底部列出地址、营业时间、医保与支付方式。\n\n网站使用 Next.js 构建并部署在 Vercel，从手机到桌面端完整响应式，采用语义化分区与键盘可访问的交互控件，并配置了面向皮拉尔地区的本地 SEO 元数据。我从零到一设计并实现了新版网站，用当前线上体验取代了旧版本和演示视频。",
    "projects.dental.date": "2026",
    "projects.project1.title": "拍卖网站",
    "projects.project1.description":
      "基于 WebSockets 的实时竞价平台，包含用户认证与响应式设计，使用 Django 构建。",
    "projects.project1.longDescription":
      "该拍卖平台支持创建商品、实时出价与即时更新。\n\n系统包含认证授权、实时通知、响应式界面以及用于管理商品和用户的后台。\n\n项目重点在于用户体验、性能与高并发场景下的稳定性。",
    "projects.project1.date": "2024",
    "projects.project2.title": "工单管理系统",
    "projects.project2.description":
      "基于 Django 与 React 的全栈平台，提供认证、CRUD 与管理后台。",
    "projects.project2.longDescription":
      "该系统用于高效管理支持工单的创建、跟踪与处理。\n\n支持角色权限、评论、附件、状态追踪和运营看板。\n\n后端可靠、前端响应式，适用于支持团队与管理场景。",
    "projects.project2.date": "2024",
    "projects.project3.title": "Mundo Figus Store",
    "projects.project3.description":
      "面向 SEO 的全栈电商平台，用于提升线上销售与自然流量增长。",
    "projects.project3.longDescription":
      "Mundo Figus Store — 全栈电商平台\n\n我为零售客户从 0 到 1 设计并开发了可扩展的 SEO 电商平台，目标是扩大市场覆盖并提升线上销售。\n\n技术架构采用 Next.js、NestJS、PostgreSQL、Docker 与自动化 CI/CD，构建了 SSR 店铺、可索引动态页面与高性能访问体验。\n\n后端实现 JWT 认证、角色权限、REST API，以及购物车、结账、订单、库存、促销和目录管理等核心能力。\n\n结果是一个高性能、可持续扩展、可支持业务增长的生产级在线商城。",
    "projects.project3.date": "2026",
    "projects.project4.title": "MundoFigus 移动应用",
    "projects.project4.description":
      "为 Mundo Figus 贴纸册业务打造的原生移动应用：浏览专辑目录、追踪已拥有与仍缺少的贴纸，并通过内置购物车与结算完成购买或交换。",
    "projects.project4.longDescription":
      "MundoFigus 移动应用 —— 原生贴纸册电商应用\n\n为贴纸册业务 Mundo Figus 开发移动应用，覆盖完整的用户旅程：发现专辑目录、追踪收藏进度，并购买或交换缺少的贴纸。\n\n移动应用（Flutter / Dart）\n使用 Flutter 与 Dart 构建跨平台应用，通过 Riverpod 管理状态、GoRouter 处理路由，并使用 flutter_secure_storage 在设备端保存认证令牌。界面包含按发行年份展示的专辑目录、带编号贴纸网格的专辑详情页（已有 / 缺少 / 刚获得），以及含小计、合计与结算的购物车。\n\n后端（FastAPI / PostgreSQL）\n基于 FastAPI 的 REST API，配合 SQLAlchemy 模型与 Alembic 迁移，运行于 PostgreSQL；Redis 用于缓存与 Celery 后台任务；Mercado Pago 负责支付；Firebase Cloud Messaging 负责推送通知与应用内更新。\n\n管理后台（React / TypeScript）\n用于管理专辑、库存与订单的 Web 后台，基于 React、TypeScript、Vite、Material UI 与 React Query 构建。\n\n基础设施\nDocker Compose 编排 API、PostgreSQL 与 Redis，前置 Nginx；通过 Codemagic CI/CD 流水线产出已签名的 Android App Bundle，并支持应用内自动更新。",
    "projects.project4.date": "2025",
    "projects.liveDemo": "在线演示",
    "projects.viewCode": "查看代码",
    "projects.viewDetails": "查看详情",
    "projects.backToProjects": "返回项目",
    "projects.technologies": "使用技术",
    "projects.projectGallery": "项目画廊",
    "projects.demoVideo": "演示视频",
    "projects.description": "描述",
  },
}

function isSupportedLanguage(value: string): value is Language {
  return value === "en" || value === "es" || value === "pt" || value === "ru" || value === "zh"
}
