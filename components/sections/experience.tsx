"use client";

import { motion } from "framer-motion";
import { Bot, Braces, Cpu, Database, Server } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/language-context";

interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  techStack: string[];
  achievements: string[];
  icon: React.ReactNode;
  color: string;
}

const baseExperience: Job[] = [
  {
    company: "Singular Innovation",
    role: "AI Engineer",
    period: "Oct 2026 – Present",
    location: "United States · Remote",
    description:
      "Owns services and automation end to end: shipping LLM-driven systems that classify and route operational data automatically, cutting manual processing by 40%.",
    techStack: [
      "n8n",
      "Make",
      "Airtable",
      "REST APIs",
      "Webhooks",
      "LLM Prompting",
      "AI Agents",
      "Human-in-the-Loop",
      "PostgreSQL",
    ],
    achievements: [
      "Ship production workflows on n8n, Make and Airtable over REST APIs and webhooks, with conditional logic, workflow validation and error handling.",
      "Write LLM steps with functional prompts, confidence thresholds and human review routing, so operational data is classified and routed automatically.",
      "Own data modeling, dashboards, docs and cross-functional delivery of stable systems, end to end.",
    ],
    icon: <Bot className="w-6 h-6" />,
    color: "bg-rose-500",
  },
  {
    company: "Afrus Impact Technologies Corporation",
    role: "Software Engineer",
    period: "Sep 2025 – Sep 2026",
    location: "United States · Remote",
    description:
      "Designed and shipped a batch working engine that processes millions of leads daily, with NestJS microservices over PostgreSQL and AI-powered workflow automation.",
    techStack: [
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Vue.js",
      "TypeScript",
      "Material UI",
      "OpenAI",
      "Anthropic",
      "RAG",
      "Docker",
      "AWS",
      "GitHub Actions",
    ],
    achievements: [
      "Built a batch engine for millions of daily leads with Node.js / NestJS, increasing system throughput by 35% across high-traffic production environments.",
      "Integrated OpenAI / Anthropic APIs with custom RAG architectures to automate workflow data extraction, boosting end-user task efficiency by 40%.",
      "Shipped Vue.js / TypeScript front ends, cutting page load times by 25%, and ran Docker, AWS and GitHub Actions for continuous integration and environment consistency.",
    ],
    icon: <Cpu className="w-6 h-6" />,
    color: "bg-cyan-500",
  },
  {
    company: "Blue Alba",
    role: "Software Engineer Intern",
    period: "Jun 2025 – Sep 2025",
    location: "United States · Remote",
    description:
      "Owned the end-to-end technical execution of a standalone MVP in an Agile team, from requirements gathering through production deployment.",
    techStack: ["Node.js", "NestJS", "PostgreSQL", "TypeScript", "Docker", "Agile", "Jest"],
    achievements: [
      "Owned a standalone MVP end to end in an Agile team, from requirements gathering to final deployment.",
      "Enforced code quality standards through peer code reviews and automated unit testing, achieving 95%+ unit-test coverage.",
      "Delivered production-ready documentation for a dashboard serving 200+ daily users.",
    ],
    icon: <Server className="w-6 h-6" />,
    color: "bg-pink-500",
  },
  {
    company: "PhysaFlow",
    role: "Data & Infrastructure Engineer",
    period: "Oct 2024 – May 2025",
    location: "United States · Remote",
    description:
      "Built enterprise-grade ETL pipelines for critical infrastructure network analysis across 12 global verticals, from multi-source ingestion to relational and graph models.",
    techStack: [
      "Python",
      "ETL Pipelines",
      "PostgreSQL",
      "Graph Models",
      "GTFS / BGP / AIS / TLE",
      "Data Validation",
      "ISO / IATA QA",
    ],
    achievements: [
      "Built ETL pipelines over GTFS, BGP, AIS and TLE data into standardized relational and graph models, covering 12 verticals.",
      "Owned compliance and licensing for 20+ official sources, with ISO / IATA QA frameworks and provenance tracking.",
      "Optimized PostgreSQL schemas and analytical SQL for sub-second monitoring latency.",
    ],
    icon: <Database className="w-6 h-6" />,
    color: "bg-emerald-500",
  },
  {
    company: "Self-Employed",
    role: "Full Stack Web Developer",
    period: "Dec 2021 – Oct 2024",
    location: "Argentina · Remote",
    description:
      "Designed, built, and deployed custom full-stack web solutions for multiple clients, including a real-time auction platform with high-concurrency bidding.",
    techStack: [
      "Django",
      "Python",
      "NestJS",
      "PostgreSQL",
      "Next.js",
      "React",
      "JavaScript",
    ],
    achievements: [
      "Built full-stack solutions, including a real-time auction platform supporting concurrent bidding operations.",
      "Delivered 10+ client apps with Next.js, React and Django, cutting 3 weeks off time-to-launch per project.",
      "Developed secure RESTful APIs and user authentication logic with Django, Python, NestJS, and PostgreSQL.",
    ],
    icon: <Braces className="w-6 h-6" />,
    color: "bg-purple-500",
  },
];

const experienceContent: Record<
  Language,
  { headingStart: string; headingAccent: string; achievementsTitle: string; jobs: Job[] }
> = {
  en: {
    headingStart: "Engineering",
    headingAccent: "Journey",
    achievementsTitle: "Key Achievements",
    jobs: baseExperience,
  },
  es: {
    headingStart: "Trayectoria",
    headingAccent: "Profesional",
    achievementsTitle: "Logros Clave",
    jobs: [
      {
        ...baseExperience[0],
        location: "Estados Unidos · Remoto",
        description:
          "Me hago cargo de los servicios y la automatización de punta a punta: despliego sistemas con LLMs que clasifican y rutean datos operacionales en automático, reduciendo el procesamiento manual en un 40%.",
        achievements: [
          "Despliego workflows en producción sobre n8n, Make y Airtable mediante REST APIs y webhooks, con lógica condicional, validación de workflows y manejo de errores.",
          "Escribo pasos con LLMs usando prompts funcionales, umbrales de confianza y ruteo a revisión humana, para clasificar y enrutar los datos operacionales de forma automática.",
          "Me hago cargo del modelado de datos, los dashboards, la documentación y el delivery interdisciplinario de sistemas estables, de punta a punta.",
        ],
      },
      {
        ...baseExperience[1],
        location: "Estados Unidos · Remoto",
        description:
          "Diseñé y desplegué un batch working engine que procesa millones de leads por día, con microservicios en NestJS sobre PostgreSQL y automatización de workflows con IA.",
        achievements: [
          "Construí un batch engine para millones de leads diarios con Node.js / NestJS, aumentando el throughput del sistema en un 35% en entornos de producción de alto tráfico.",
          "Integré las APIs de OpenAI / Anthropic con arquitecturas RAG custom para automatizar la extracción de datos en workflows, mejorando la eficiencia del usuario final en un 40%.",
          "Desplegué frontends con Vue.js / TypeScript, reduciendo los tiempos de carga en un 25%, y operé Docker, AWS y GitHub Actions para mantener CI y consistencia de entornos.",
        ],
      },
      {
        ...baseExperience[2],
        location: "Estados Unidos · Remoto",
        description:
          "Lideré la ejecución técnica end-to-end de un MVP independiente en un equipo Agile, desde la toma de requisitos hasta el despliegue en producción.",
        achievements: [
          "Fui dueño de la ejecución end-to-end de un MVP independiente en un equipo Agile, desde el relevamiento inicial de requisitos hasta el despliegue final.",
          "Apliqué estándares estrictos de calidad de código mediante code reviews entre pares y tests unitarios automatizados, logrando más del 95% de cobertura.",
          "Entregué documentación lista para producción de un dashboard con más de 200 usuarios diarios.",
        ],
      },
      {
        ...baseExperience[3],
        location: "Estados Unidos · Remoto",
        description:
          "Construí pipelines ETL de nivel enterprise para el análisis de redes de infraestructura crítica en 12 verticales globales, desde la ingesta multi-fuente hasta modelos relacionales y de grafos.",
        achievements: [
          "Construí pipelines ETL sobre datos GTFS, BGP, AIS y TLE hacia modelos relacionales y de grafos estandarizados, cubriendo 12 verticales.",
          "Me hice cargo del cumplimiento y las licencias de más de 20 fuentes oficiales, con frameworks de QA ISO / IATA y trazabilidad de procedencia.",
          "Optimicé schemas de PostgreSQL y SQL analítico para una latencia de monitoreo sub-segundo.",
        ],
      },
      {
        ...baseExperience[4],
        location: "Argentina · Remoto",
        description:
          "Diseñé, construí y desplegué soluciones web full-stack a medida para múltiples clientes, incluyendo una plataforma de subastas en tiempo real con concurrencia alta.",
        achievements: [
          "Construí soluciones full-stack, incluyendo una plataforma de subastas en tiempo real con operaciones de puja concurrentes.",
          "Entregué más de 10 aplicaciones para clientes con Next.js, React y Django, recortando 3 semanas del time-to-launch por proyecto.",
          "Desarrollé APIs RESTful seguras y lógica de autenticación con Django, Python, NestJS y PostgreSQL.",
        ],
      },
    ],
  },
  pt: {
    headingStart: "Jornada de",
    headingAccent: "Engenharia",
    achievementsTitle: "Principais Resultados",
    jobs: [
      {
        ...baseExperience[0],
        location: "Estados Unidos · Remoto",
        description:
          "Responsável por serviços e automação de ponta a ponta: entrego sistemas com LLMs que classificam e roteiam dados operacionais automaticamente, reduzindo o processamento manual em 40%.",
        achievements: [
          "Entrego workflows em produção sobre n8n, Make e Airtable via REST APIs e webhooks, com lógica condicional, validação de workflows e tratamento de erros.",
          "Escrevo etapas com LLMs usando prompts funcionais, limiares de confiança e roteamento para revisão humana, automatizando a classificação e o roteamento dos dados operacionais.",
          "Cuido do modelamento de dados, dashboards, documentação e entrega cross-functional de sistemas estáveis, de ponta a ponta.",
        ],
      },
      {
        ...baseExperience[1],
        location: "Estados Unidos · Remoto",
        description:
          "Projetei e entreguei um batch working engine que processa milhões de leads por dia, com microsserviços em NestJS sobre PostgreSQL e automação de workflows com IA.",
        achievements: [
          "Construí um batch engine para milhões de leads diários com Node.js / NestJS, aumentando o throughput do sistema em 35% em ambientes de produção de alto tráfego.",
          "Integrei as APIs da OpenAI / Anthropic com arquiteturas RAG customizadas para automatizar a extração de dados em workflows, elevando a eficiência do usuário final em 40%.",
          "Entreguei frontends com Vue.js / TypeScript, reduzindo o tempo de carregamento em 25%, e operei Docker, AWS e GitHub Actions para manter CI e consistência de ambientes.",
        ],
      },
      {
        ...baseExperience[2],
        location: "Estados Unidos · Remoto",
        description:
          "Liderei a execução técnica end-to-end de um MVP independente em um time Agile, do levantamento de requisitos ao deploy em produção.",
        achievements: [
          "Fui dono da execução end-to-end de um MVP independente em um time Agile, do levantamento inicial de requisitos ao deploy final.",
          "Impusi padrões rigorosos de qualidade de código via code reviews entre pares e testes unitários automatizados, alcançando mais de 95% de cobertura.",
          "Entreguei documentação pronta para produção de um dashboard com mais de 200 usuários diários.",
        ],
      },
      {
        ...baseExperience[3],
        location: "Estados Unidos · Remoto",
        description:
          "Construí pipelines ETL de nível enterprise para análise de redes de infraestrutura crítica em 12 verticais globais, da ingestão multi-fonte aos modelos relacionais e de grafos.",
        achievements: [
          "Construí pipelines ETL sobre dados GTFS, BGP, AIS e TLE em modelos relacionais e de grafos padronizados, cobrindo 12 verticais.",
          "Assumi conformidade e licenciamento de mais de 20 fontes oficiais, com frameworks de QA ISO / IATA e rastreabilidade de proveniência.",
          "Otimizei schemas de PostgreSQL e SQL analítico para latência de monitoramento abaixo de um segundo.",
        ],
      },
      {
        ...baseExperience[4],
        location: "Argentina · Remoto",
        description:
          "Projetei, construí e implantei soluções web full-stack sob medida para múltiplos clientes, incluindo uma plataforma de leilões em tempo real com alta concorrência.",
        achievements: [
          "Construí soluções full-stack, incluindo uma plataforma de leilões em tempo real com operações de lance concorrentes.",
          "Entreguei mais de 10 aplicações para clientes com Next.js, React e Django, cortando 3 semanas do time-to-launch por projeto.",
          "Desenvolvi APIs RESTful seguras e lógica de autenticação com Django, Python, NestJS e PostgreSQL.",
        ],
      },
    ],
  },
  ru: {
    headingStart: "Инженерный",
    headingAccent: "Путь",
    achievementsTitle: "Ключевые Результаты",
    jobs: [
      {
        ...baseExperience[0],
        location: "США · Удалённо",
        description:
          "Отвечаю за сервисы и автоматизацию end-to-end: создаю LLM-системы, которые автоматически классифицируют и маршрутизируют операционные данные, сокращая ручную обработку на 40%.",
        achievements: [
          "Выпускаю production-workflows на n8n, Make и Airtable через REST API и webhooks, с условной логикой, валидацией workflows и обработкой ошибок.",
          "Пишу LLM-шаги с функциональными промптами, порогами уверенности и маршрутизацией на человеческую проверку, автоматизируя классификацию и маршрутизацию операционных данных.",
          "Отвечаю за моделирование данных, дашборды, документацию и кросс-функциональную поставку стабильных систем end-to-end.",
        ],
      },
      {
        ...baseExperience[1],
        location: "США · Удалённо",
        description:
          "Спроектировал и развернул batch working engine, обрабатывающий миллионы лидов в день, на микросервисах NestJS поверх PostgreSQL с AI-автоматизацией workflow.",
        achievements: [
          "Построил batch engine для миллионов лидов в день на Node.js / NestJS, увеличив пропускную способность на 35% в высоконагруженных production-средах.",
          "Интегрировал API OpenAI / Anthropic с кастомными RAG-архитектурами для автоматизации извлечения данных в workflow, повысив эффективность конечного пользователя на 40%.",
          "Выпустил фронтенды на Vue.js / TypeScript, сократив время загрузки страниц на 25%, и использовал Docker, AWS и GitHub Actions для CI и единообразия сред.",
        ],
      },
      {
        ...baseExperience[2],
        location: "США · Удалённо",
        description:
          "Отвечал за end-to-end техническое выполнение самостоятельного MVP в Agile-команде — от сбора требований до продакшн-деплоя.",
        achievements: [
          "Был владельцем end-to-end выполнения независимого MVP в Agile-команде — от первичного сбора требований до финального деплоя.",
          "Обеспечил строгие стандарты качества кода через peer code review и автоматизированное юнит-тестирование, достигнув более 95% покрытия.",
          "Подготовил production-ready документацию для дашборда с более чем 200 ежедневными пользователями.",
        ],
      },
      {
        ...baseExperience[3],
        location: "США · Удалённо",
        description:
          "Построил ETL-пайплайны enterprise-уровня для анализа сетей критической инфраструктуры в 12 глобальных вертикалях — от multi-source ingestion до реляционных и графовых моделей.",
        achievements: [
          "Построил ETL-пайплайны над данными GTFS, BGP, AIS и TLE в стандартизированные реляционные и графовые модели, покрыв 12 вертикалей.",
          "Отвечал за compliance и лицензирование более 20 официальных источников, с QA-фреймворками ISO / IATA и трассировкой происхождения данных.",
          "Оптимизировал схемы PostgreSQL и аналитический SQL для субсекундной латентности мониторинга.",
        ],
      },
      {
        ...baseExperience[4],
        location: "Аргентина · Удалённо",
        description:
          "Проектировал, создавал и разворачивал кастомные full-stack web-решения для множества клиентов, включая real-time аукционную платформу с высокой конкурентностью ставок.",
        achievements: [
          "Создавал full-stack решения, включая real-time аукционную платформу с конкурентными операциями ставок.",
          "Поставил более 10 приложений для клиентов на Next.js, React и Django, сокращая время до запуска на 3 недели в каждом проекте.",
          "Разработал защищённые RESTful API и логику аутентификации на Django, Python, NestJS и PostgreSQL.",
        ],
      },
    ],
  },
  zh: {
    headingStart: "工程",
    headingAccent: "经历",
    achievementsTitle: "关键成果",
    jobs: [
      {
        ...baseExperience[0],
        location: "美国 · 远程",
        description:
          "端到端负责服务与自动化：交付基于 LLM 的系统，自动完成运营数据的分类与路由，人工处理量减少 40%。",
        achievements: [
          "基于 n8n、Make 和 Airtable，通过 REST API 与 webhook 交付生产级工作流，包含条件逻辑、工作流校验与错误处理。",
          "编写 LLM 步骤，使用功能化提示词、置信度阈值与人工复核路由，实现运营数据的自动分类与分发。",
          "端到端负责数据建模、仪表盘、文档以及跨职能的稳定系统交付。",
        ],
      },
      {
        ...baseExperience[1],
        location: "美国 · 远程",
        description:
          "设计并交付每日处理数百万条线索的批处理引擎，基于 PostgreSQL 的 NestJS 微服务，并结合 AI 工作流自动化。",
        achievements: [
          "使用 Node.js / NestJS 构建每日处理数百万条线索的批处理引擎，在高流量生产环境中将系统吞吐量提升 35%。",
          "集成 OpenAI / Anthropic API 与定制 RAG 架构，实现工作流数据抽取自动化，将终端用户任务效率提升 40%。",
          "交付 Vue.js / TypeScript 前端，页面加载时间降低 25%，并使用 Docker、AWS 与 GitHub Actions 维持持续集成与环境一致性。",
        ],
      },
      {
        ...baseExperience[2],
        location: "美国 · 远程",
        description:
          "在 Agile 团队中独立负责一个 MVP 项目从需求收集到生产部署的端到端技术执行。",
        achievements: [
          "在 Agile 团队中端到端负责独立 MVP，从最初需求收集到最终部署。",
          "通过同行代码评审与自动化单元测试执行严格的代码质量标准，测试覆盖率达 95%+。",
          "为服务 200+ 日活用户的仪表盘交付生产就绪文档。",
        ],
      },
      {
        ...baseExperience[3],
        location: "美国 · 远程",
        description:
          "为 12 个全球垂直领域的关键基础设施网络分析构建企业级 ETL 管道，从多源采集到关系模型与图模型。",
        achievements: [
          "构建 GTFS、BGP、AIS 与 TLE 数据的 ETL 管道，输出标准化关系模型与图模型，覆盖 12 个垂直领域。",
          "负责 20+ 官方数据源的合规与授权，建立 ISO / IATA 质量保证框架并追踪数据来源。",
          "优化 PostgreSQL 模式与分析型 SQL，将监控延迟控制在亚秒级。",
        ],
      },
      {
        ...baseExperience[4],
        location: "阿根廷 · 远程",
        description:
          "为多个客户设计、构建并部署定制化全栈 Web 解决方案，包括支持高并发出价的实时拍卖平台。",
        achievements: [
          "构建全栈解决方案，包括支持并发出价的实时拍卖平台。",
          "使用 Next.js、React 与 Django 交付 10+ 客户应用，每个项目的上线时间缩短 3 周。",
          "使用 Django、Python、NestJS 与 PostgreSQL 开发安全的 RESTful API 与用户认证逻辑。",
        ],
      },
    ],
  },
};

export function Experience() {
  const { language } = useLanguage();
  const content = experienceContent[language];
  const experience = content.jobs;

  return (
    <section id="experience" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
          {content.headingStart} <span className="text-indigo-500">{content.headingAccent}</span>
        </h2>
        <div className="h-1 w-20 bg-indigo-500 rounded-full"></div>
      </motion.div>

      <div className="space-y-12 relative border-l border-gray-800 ml-3 md:ml-6 pl-8 md:pl-12">
        {experience.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative"
          >
            {/* Timeline Dot with Icon */}
            <div
              className={`absolute -left-[54px] md:-left-[74px] top-0 h-10 w-10 md:h-12 md:w-12 rounded-full border-4 border-gray-950 ${job.color} flex items-center justify-center text-white shadow-lg shadow-${job.color}/20`}
            >
              {job.icon}
            </div>

            <div className="glass-card p-6 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{job.role}</h3>
                  <div className="text-lg font-medium text-indigo-400">{job.company}</div>
                  <div className="text-xs font-mono text-gray-500 mt-1">{job.location}</div>
                </div>
                <span className="text-sm font-mono text-gray-500 bg-gray-900/50 px-3 py-1 rounded-full border border-gray-800 self-start">
                  {job.period}
                </span>
              </div>

              <p className="text-gray-400 mb-6 leading-relaxed">{job.description}</p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  {content.achievementsTitle}
                </h4>
                <ul className="space-y-2">
                  {job.achievements.map((item, i) => (
                    <li key={i} className="flex items-start text-sm md:text-base text-gray-300">
                      <span
                        className={`mr-3 mt-1.5 h-1.5 w-1.5 min-w-[6px] rounded-full ${job.color}`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {job.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-800 text-gray-300 border border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
