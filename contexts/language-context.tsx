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
