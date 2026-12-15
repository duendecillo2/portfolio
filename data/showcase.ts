import type { Language } from "@/contexts/language-context"

export interface ProjectBase {
  id: string
  detailId?: string
  year?: string
  featured: boolean
  tags: string[]
  link?: string
  github?: string
  video?: string
  images?: string[]
  imageFit?: "cover" | "contain"
}

export interface ProjectCopy {
  title: string
  description: string
  highlights: string[]
}

export const baseProjects: ProjectBase[] = [
  {
    id: "rentchain",
    detailId: "rentchain",
    year: "2026",
    featured: true,
    tags: ["Cardano", "Aiken", "Plutus V3", "MeshJS", "React", "TypeScript", "Vite", "CIP-30"],
    link: "https://alquiler-cardano.vercel.app/",
    github: "https://github.com/Gonzalo-Ranieri/alquiler-cardano",
    images: [
      "/images/rentchain-landing.webp",
      "/images/rentchain-tenant.webp",
      "/images/rentchain-landlord.webp",
    ],
  },
  {
    id: "mundo",
    detailId: "mundo-figus-store",
    year: "2026",
    featured: true,
    tags: ["Next.js", "NestJS", "PostgreSQL", "Docker", "Nginx", "Mercado Pago", "CI/CD", "JWT"],
    video: "https://youtu.be/y7x6XbN12sE",
    images: ["/images/MFWEB1.Png", "/images/MFWEB2.Png", "/images/MFWEB3.Png", "/images/MFWEB4.Png"],
  },
  {
    id: "mundo-app",
    detailId: "mundo-app",
    year: "2025",
    featured: true,
    tags: ["Flutter", "Dart", "Riverpod", "FastAPI", "PostgreSQL", "Redis", "Firebase", "Docker", "Nginx", "Mercado Pago"],
    imageFit: "contain",
    images: [
      "/images/MFAPP1.jpg",
      "/images/MFAPP3.jpg",
      "/images/MFAPP2.jpg",
      "/images/MFAPP4.jpg",
      "/images/MFAPP5.jpg",
    ],
  },
  {
    id: "auction",
    detailId: "auction-website",
    year: "2024",
    featured: true,
    tags: ["Django", "Django Channels", "WebSockets", "Docker", "Vanilla JavaScript"],
    github: "https://github.com/mcanguillen",
    video: "https://www.youtube.com/watch?v=2lTC5O10n9w",
    images: [
      "/images/fotoMF1.png",
      "/images/fotoMF2.png",
      "/images/fotoMF3.png",
      "/images/fotoMF4.png",
      "/images/fotoMF5.png",
      "/images/fotoMF6.png",
      "/images/fotoMF7.png",
    ],
  },
  {
    id: "dental",
    detailId: "nor-dental-pilar",
    featured: true,
    tags: ["Next.js", "React", "Accessible Tabs", "Responsive Design", "Local SEO", "WhatsApp Booking", "Vercel"],
    link: "https://www.nordentalpilar.com.ar/",
    images: [
      "/images/nordental-hero.webp",
      "/images/nordental-criterion.webp",
      "/images/nordental-process.webp",
      "/images/nordental-specialist.webp",
      "/images/nordental-consultorio.webp",
      "/images/nordental-mobile.webp",
    ],
  },
  {
    id: "analytics",
    detailId: "ticket-system",
    year: "2024",
    featured: false,
    tags: ["React", "TypeScript", "Bootstrap", "Postgres"],
    github: "https://github.com/mcanguillen",
    video: "https://www.youtube.com/watch?v=kF1iR2oSZmc",
    images: [
      "/images/fotoST1.png",
      "/images/fotoST2.png",
      "/images/fotoST3.png",
      "/images/fotoST4.png",
      "/images/fotoST5.png",
      "/images/fotoST6.png",
      "/images/fotoST7.png",
      "/images/fotoST8.png",
    ],
  },
  {
    id: "portfolio",
    featured: false,
    tags: ["Next.js", "TailwindCSS", "Framer Motion", "Vercel"],
    link: "https://portfolio-martin-canguillen.vercel.app/",
  },
]

export interface ProjectsLocaleContent {
  label: string
  titleA: string
  titleB: string
  subtitle: string
  contributionsLabel: string
  stackLabel: string
  archiveTitle: string
  watchDemo: string
  liveDemo: string
  viewCode: string
  viewDetails: string
  caseStudy: string
  items: Record<string, ProjectCopy>
}

export const projectsContent: Record<Language, ProjectsLocaleContent> = {
  en: {
    label: "Selected work",
    titleA: "Case studies,",
    titleB: "not just cards.",
    subtitle:
      "A few projects where I owned the architecture, implementation and the path to production — with the specific contributions and honest limits behind each one.",
    contributionsLabel: "What I built",
    stackLabel: "Stack",
    archiveTitle: "More work",
    watchDemo: "Watch demo",
    liveDemo: "Live demo",
    viewCode: "Source",
    viewDetails: "View details",
    caseStudy: "Read case study",
    items: {
      rentchain: {
        title: "RentChain — Cardano Rental Escrow",
        description:
          "Rental protocol on Cardano: security-deposit escrow, rent collection with immutable receipts and 2-of-3 dispute resolution. Built at the Cardano DevX Hackathon 2026 with Gonzalo Ranieri, a partner and long-time personal friend.",
        highlights: [
          "Designed and built three Plutus V3 validators in Aiken (deposit_escrow, payment_schedule, payment) backed by 109 on-chain checks and 51 off-chain tests in MeshJS.",
          "The deposit moves only by rule: mutual release, automatic refund after the lease deadline, or a 2-of-3 quorum of landlord, tenant and a fixed arbiter parameterised into the validator.",
          "Every payment appends an immutable receipt. Overdue flags are permissionless and move no funds, with a 10-minute validity window and schedule-scoped payouts that prevent double satisfaction.",
          "Vite + React + TypeScript tenant and landlord consoles with CIP-30 wallet connect, live chain reads and a ledger-instrument design system (subsetted Iosevka, measured contrast, plain-language glossary).",
          "Deployed on preprod with script addresses, policy IDs and transactions verifiable on Cardanoscan; ≈$0.03 per on-chain rent collection against a 1–2% of rent or $10/property/month model.",
        ],
      },
      dental: {
        title: "Nordental Pilar — Dental Clinic Platform",
        description:
          "Editorial website for Nordental Pilar, the dental implant practice of Dr. Oscar Alberto Canguillen in Pilar, Buenos Aires: treatments, a four-step implant protocol, clinic gallery, FAQ and WhatsApp booking.",
        highlights: [
          "Designed and built the new site around a clear editorial concept: implants explained with criteria, craft and time, instead of generic clinic copy.",
          "Implemented the four-step implant protocol (evaluation, placement, integration, crown) as accessible tabs paired with a custom technical illustration.",
          "Structured treatments, doctor profile, clinic spaces and FAQ into one clear narrative for patients, with WhatsApp booking as the main conversion path.",
          "Responsive from 390px mobile to desktop, with local SEO metadata and a fast Next.js deployment on Vercel.",
        ],
      },
      mundo: {
        title: "Mundo Figus Store",
        description:
          "Full-stack SEO-first e-commerce platform built end-to-end with ownership across architecture, backend, frontend, data model, infrastructure, and deployment.",
        highlights: [
          "Built a production-grade architecture with SSR storefront, REST APIs, auth, admin roles, and transactional workflows.",
          "Implemented SEO-driven product pages, metadata strategy, and performance optimization for organic acquisition.",
          "Deployed and operated the platform on private VPS infrastructure with containers, Nginx, and automated releases.",
        ],
      },
      "mundo-app": {
        title: "MundoFigus Mobile App",
        description:
          "Native mobile app for the Mundo Figus sticker-album business: browse the album catalog, track which stickers you own or still need, and buy or exchange the missing ones with a built-in cart and checkout.",
        highlights: [
          "Built the cross-platform app in Flutter/Dart with Riverpod state management, GoRouter navigation and secure local storage for auth tokens.",
          "Designed the collection UX: cover catalog by release year, numbered sticker grid with owned/missing/just-acquired states, and a cart with subtotal and checkout.",
          "Owned the FastAPI + PostgreSQL backend with SQLAlchemy/Alembic migrations, Redis caching, Mercado Pago payments and Firebase Cloud Messaging push notifications.",
          "Shipped through Docker Compose and Nginx, with Codemagic CI/CD pipelines for Android releases and automated in-app updates.",
        ],
      },
      auction: {
        title: "Real-Time Auction Platform",
        description:
          "A backend-driven real-time auction system leveraging Django Channels for instant bidirectional WebSocket communication.",
        highlights: [
          "Architected a robust WebSocket layer using Django Channels for sub-second updates.",
          "Implemented complex bidding logic with purely backend-managed state.",
          "Containerized the complete ecosystem using Docker for scalable production deployment.",
        ],
      },
      analytics: {
        title: "Enterprise Analytics Dashboard",
        description: "Ticket Management System with responsive data grids and comprehensive admin panels.",
        highlights: [
          "Virtualized data grids for performance.",
          "Completely responsive UI for mobile administration.",
          "Integrated with complex backend ETL pipelines.",
        ],
      },
      portfolio: {
        title: "Portfolio & Client Sites",
        description:
          "High-performance marketing sites and personal portfolio with focus on SEO and Vital metrics.",
        highlights: [
          "Lighthouse scores > 90 across all metrics.",
          "Fully accessible and responsive designs.",
          "Automated CI/CD pipelines via GitHub Actions.",
        ],
      },
    },
  },
  es: {
    label: "Proyectos",
    titleA: "Casos de estudio,",
    titleB: "no solo tarjetas.",
    subtitle:
      "Pocos proyectos donde me hice cargo de la arquitectura, la implementación y el camino a producción, con aportes concretos y límites honestos en cada uno.",
    contributionsLabel: "Qué construí",
    stackLabel: "Stack",
    archiveTitle: "Más trabajo",
    watchDemo: "Ver demo",
    liveDemo: "Demo en vivo",
    viewCode: "Código",
    viewDetails: "Ver detalle",
    caseStudy: "Leer caso de estudio",
    items: {
      rentchain: {
        title: "RentChain — Escrow de Alquiler en Cardano",
        description:
          "Protocolo de alquiler sobre Cardano: escrow del depósito de garantía, cobro de renta con recibos inmutables y resolución de disputas 2-de-3. Nació en el Cardano DevX Hackathon 2026 junto a Gonzalo Ranieri, socio y amigo personal de hace muchos años.",
        highlights: [
          "Diseñamos y construimos tres validadores Plutus V3 en Aiken (deposit_escrow, payment_schedule y payment) con 109 checks on-chain y 51 tests off-chain en MeshJS.",
          "El depósito se mueve solo por regla: liberación por consenso mutuo, reintegro automático al vencer el plazo o un quórum 2-de-3 entre propietario, inquilino y un árbitro fijo parametrizado en el validador.",
          "Cada pago agrega un recibo inmutable. La mora se marca sin permisos y sin mover fondos, con ventana de validez de 10 minutos y outputs atados al horario propio para evitar doble satisfacción.",
          "Consolas de inquilino y propietario en Vite + React + TypeScript con wallet CIP-30, lectura de cadena en vivo y un design system de instrumento contable (Iosevka subset, contraste medido, glosario claro).",
          "Desplegado en preprod con direcciones, policy IDs y transacciones verificables en Cardanoscan; ≈USD 0,03 por cobro on-chain frente a un modelo de 1–2% de la renta o USD 10 por propiedad/mes.",
        ],
      },
      dental: {
        title: "Nordental Pilar — Plataforma Dental",
        description:
          "Sitio editorial para Nordental Pilar, el consultorio de implantología dental del Dr. Oscar Alberto Canguillen en Pilar, Buenos Aires: tratamientos, protocolo de implantes en cuatro etapas, galería del consultorio, FAQ y turnos por WhatsApp.",
        highlights: [
          "Diseñé y construí el nuevo sitio con un concepto editorial claro: explicar los implantes con criterio, oficio y tiempo, en lugar de copy genérico de clínica.",
          "Implementé el protocolo de implantes en cuatro etapas (evaluación, colocación, integración, corona) como tabs accesibles con una ilustración técnica propia.",
          "Organicé tratamientos, perfil del doctor, espacios del consultorio y preguntas frecuentes en una narrativa clara para pacientes, con turnos por WhatsApp como principal camino de conversión.",
          "Responsive de 390px a desktop, con metadata de SEO local y un deploy rápido de Next.js en Vercel.",
        ],
      },
      mundo: {
        title: "Mundo Figus Store",
        description:
          "Plataforma e-commerce full-stack orientada a SEO, desarrollada end-to-end con ownership completo.",
        highlights: [
          "Construí una arquitectura productiva con SSR, APIs REST, auth y flujos transaccionales.",
          "Implementé estrategia SEO con páginas indexables y optimización de performance.",
          "Desplegué y operé infraestructura en VPS privado con contenedores y Nginx.",
        ],
      },
      "mundo-app": {
        title: "App Móvil MundoFigus",
        description:
          "App móvil nativa para el negocio de álbumes de figuritas de Mundo Figus: catálogo de álbumes, control de qué figuritas tenés y cuáles te faltan, y compra o intercambio de las que faltan con carrito y checkout integrados.",
        highlights: [
          "Construí la app cross-platform en Flutter/Dart con Riverpod, GoRouter y almacenamiento local seguro para los tokens de autenticación.",
          "Diseñé la UX de colección: catálogo por año de lanzamiento, grilla numerada de figuritas con estados (tenida / faltante / recién conseguida) y carrito con subtotal y checkout.",
          "Me hice cargo del backend FastAPI + PostgreSQL con SQLAlchemy/Alembic, caché con Redis, pagos con Mercado Pago y notificaciones push con Firebase Cloud Messaging.",
          "Despliegué con Docker Compose y Nginx, con pipelines de CI/CD en Codemagic para releases Android y actualizaciones in-app automáticas.",
        ],
      },
      auction: {
        title: "Plataforma de Subastas en Tiempo Real",
        description:
          "Sistema de subastas backend-driven en tiempo real usando Django Channels y comunicación WebSocket bidireccional.",
        highlights: [
          "Arquitectura WebSocket robusta para actualizaciones en sub-segundos.",
          "Lógica compleja de pujas gestionada en backend.",
          "Ecosistema completo containerizado con Docker para despliegue escalable.",
        ],
      },
      analytics: {
        title: "Dashboard Analítico Empresarial",
        description: "Sistema de gestión de tickets con grillas responsivas y paneles de administración integrales.",
        highlights: [
          "Virtualización de grillas para alto rendimiento.",
          "UI completamente responsiva para administración móvil.",
          "Integración con pipelines ETL complejos de backend.",
        ],
      },
      portfolio: {
        title: "Portfolio y Sitios para Clientes",
        description:
          "Sitios de alto rendimiento y portfolio personal con foco en SEO y métricas de Core Web Vitals.",
        highlights: [
          "Lighthouse > 90 en métricas clave.",
          "Diseños totalmente accesibles y responsivos.",
          "Pipelines CI/CD automatizados con GitHub Actions.",
        ],
      },
    },
  },
  pt: {
    label: "Projetos",
    titleA: "Estudos de caso,",
    titleB: "não apenas cards.",
    subtitle:
      "Poucos projetos em que assumi arquitetura, implementação e o caminho até produção — com contribuições específicas e limites honestos em cada um.",
    contributionsLabel: "O que construí",
    stackLabel: "Stack",
    archiveTitle: "Mais trabalhos",
    watchDemo: "Ver demo",
    liveDemo: "Demo ao vivo",
    viewCode: "Código",
    viewDetails: "Ver detalhes",
    caseStudy: "Ler estudo de caso",
    items: {
      rentchain: {
        title: "RentChain — Escrow de Aluguel na Cardano",
        description:
          "Protocolo de aluguel na Cardano: escrow do depósito de segurança, cobrança de aluguel com recibos imutáveis e resolução de disputas 2-de-3. Construído no Cardano DevX Hackathon 2026 com Gonzalo Ranieri, sócio e amigo pessoal de longa data.",
        highlights: [
          "Projetamos e construímos três validadores Plutus V3 em Aiken (deposit_escrow, payment_schedule e payment) com 109 checks on-chain e 51 testes off-chain em MeshJS.",
          "O depósito só se move por regra: liberação por consenso mútuo, devolução automática após o prazo ou quórum 2-de-3 entre proprietário, inquilino e um árbitro fixo parametrizado no validador.",
          "Cada pagamento adiciona um recibo imutável. A inadimplência é sinalizada sem permissão e sem mover fundos, com janela de validade de 10 minutos e saídas vinculadas ao cronograma para evitar dupla satisfação.",
          "Consoles de inquilino e proprietário em Vite + React + TypeScript com wallet CIP-30, leitura ao vivo da cadeia e design system de instrumento contábil (Iosevka subset, contraste medido, glossário claro).",
          "Publicado em preprod com endereços, policy IDs e transações verificáveis no Cardanoscan; ≈US$ 0,03 por cobrança on-chain contra um modelo de 1–2% do aluguel ou US$ 10 por imóvel/mês.",
        ],
      },
      dental: {
        title: "Nordental Pilar — Plataforma Odontológica",
        description:
          "Site editorial para a Nordental Pilar, o consultório de implantodontia do Dr. Oscar Alberto Canguillen em Pilar, Buenos Aires: tratamentos, protocolo de implantes em quatro etapas, galeria do consultório, FAQ e agendamento por WhatsApp.",
        highlights: [
          "Desenhei e construí o novo site com um conceito editorial claro: explicar implantes com critério, ofício e tempo, em vez de texto genérico de clínica.",
          "Implementei o protocolo de implantes em quatro etapas (avaliação, colocação, integração, coroa) como abas acessíveis com uma ilustração técnica própria.",
          "Organizei tratamentos, perfil do dentista, espaços do consultório e perguntas frequentes em uma narrativa clara para pacientes, com agendamento por WhatsApp como principal caminho de conversão.",
          "Responsivo de 390px ao desktop, com metadados de SEO local e deploy rápido de Next.js na Vercel.",
        ],
      },
      mundo: {
        title: "Mundo Figus Store",
        description:
          "Plataforma e-commerce full-stack orientada a SEO, construída ponta a ponta.",
        highlights: [
          "Arquitetura de produção com SSR, APIs REST, autenticação e fluxos transacionais.",
          "Estratégia SEO com páginas indexáveis e otimização de performance.",
          "Infraestrutura em VPS privado com contêineres, Nginx e releases automatizados.",
        ],
      },
      "mundo-app": {
        title: "App Móvel MundoFigus",
        description:
          "Aplicativo mobile nativo para o negócio de álbuns de figurinhas da Mundo Figus: catálogo de álbuns, controle de quais figurinhas você tem e quais faltam, e compra ou troca das que faltam com carrinho e checkout integrados.",
        highlights: [
          "Construí o app cross-platform em Flutter/Dart com Riverpod, GoRouter e armazenamento local seguro para os tokens de autenticação.",
          "Desenhei a UX de coleção: catálogo por ano de lançamento, grid numerado de figurinhas com estados (tem / falta / acabou de conseguir) e carrinho com subtotal e checkout.",
          "Cuidei do backend FastAPI + PostgreSQL com SQLAlchemy/Alembic, cache com Redis, pagamentos via Mercado Pago e push notifications com Firebase Cloud Messaging.",
          "Entreguei com Docker Compose e Nginx, com pipelines de CI/CD no Codemagic para releases Android e updates in-app automáticos.",
        ],
      },
      auction: {
        title: "Plataforma de Leilão em Tempo Real",
        description:
          "Sistema de leilão em tempo real com Django Channels e comunicação WebSocket bidirecional.",
        highlights: [
          "Camada WebSocket robusta para atualizações em sub-segundos.",
          "Lógica de lances complexa controlada no backend.",
          "Ecosistema completo containerizado com Docker para escala.",
        ],
      },
      analytics: {
        title: "Dashboard Analítico Corporativo",
        description: "Sistema de tickets com grids responsivos e painéis administrativos completos.",
        highlights: [
          "Virtualização de grids para melhor performance.",
          "UI totalmente responsiva para administração mobile.",
          "Integração com pipelines ETL complexos de backend.",
        ],
      },
      portfolio: {
        title: "Portfólio e Sites para Clientes",
        description:
          "Sites de alta performance e portfólio pessoal com foco em SEO e métricas vitais.",
        highlights: [
          "Pontuações Lighthouse acima de 90.",
          "Designs acessíveis e responsivos.",
          "CI/CD automatizado com GitHub Actions.",
        ],
      },
    },
  },
  ru: {
    label: "Проекты",
    titleA: "Кейсы,",
    titleB: "а не просто карточки.",
    subtitle:
      "Несколько проектов, где я отвечал за архитектуру, реализацию и путь до production — с конкретным вкладом и честными ограничениями каждого.",
    contributionsLabel: "Что я сделал",
    stackLabel: "Стек",
    archiveTitle: "Другие работы",
    watchDemo: "Смотреть демо",
    liveDemo: "Live-демо",
    viewCode: "Исходный код",
    viewDetails: "Подробнее",
    caseStudy: "Читать кейс",
    items: {
      rentchain: {
        title: "RentChain — арендный escrow на Cardano",
        description:
          "Протокол аренды на Cardano: escrow страхового депозита, сбор аренды с неизменяемыми квитанциями и разрешение споров 2-из-3. Создан на Cardano DevX Hackathon 2026 вместе с Гонсало Раньери (Gonzalo Ranieri) — партнёром и давним личным другом.",
        highlights: [
          "Спроектировали и собрали три валидатора Plutus V3 на Aiken (deposit_escrow, payment_schedule, payment) со 109 on-chain проверками и 51 off-chain тестом на MeshJS.",
          "Депозит движется только по правилу: по взаимному согласию, автоматическим возвратом после окончания срока аренды или кворумом 2-из-3 (собственник, арендатор и фиксированный арбитр как параметр валидатора).",
          "Каждый платёж добавляет неизменяемую квитанцию. Просрочку может отметить любой без перемещения средств; окно валидности — 10 минут, а выплаты привязаны к графику и исключают двойное удовлетворение.",
          "Консоли арендатора и собственника на Vite + React + TypeScript с кошельком CIP-30, чтением данных цепи в реальном времени и дизайн-системой «инструмент учёта» (Iosevka subset, измеренный контраст, понятный глоссарий).",
          "Развёрнуто на preprod с адресами скриптов, policy ID и транзакциями, проверяемыми на Cardanoscan; ≈$0,03 за on-chain сбор аренды при модели 1–2% от аренды или $10 за объект в месяц.",
        ],
      },
      dental: {
        title: "Nordental Pilar — стоматологическая платформа",
        description:
          "Редакционный сайт клиники Nordental Pilar — стоматологической имплантологии доктора Оскара Альберто Кангильена (Dr. Oscar Alberto Canguillen) в Пиларе, Буэнос-Айрес: лечение, четырёхэтапный протокол имплантации, галерея клиники, FAQ и запись через WhatsApp.",
        highlights: [
          "Спроектировал и собрал новый сайт вокруг ясной редакционной идеи: объяснить имплантацию через критерий, опыт и время вместо типичного текста клиники.",
          "Реализовал четырёхэтапный протокол имплантации (оценка, установка, интеграция, коронка) в виде доступных вкладок с собственной технической иллюстрацией.",
          "Структурировал лечение, профиль врача, пространство клиники и FAQ в понятный нарратив для пациентов с записью через WhatsApp как основным путём конверсии.",
          "Адаптив от 390px до десктопа, локальные SEO-метаданные и быстрый деплой Next.js на Vercel.",
        ],
      },
      mundo: {
        title: "Mundo Figus Store",
        description: "Full-stack e-commerce платформа с SEO-фокусом, реализованная end-to-end.",
        highlights: [
          "Построил production-архитектуру с SSR, REST API, auth и транзакционными workflow.",
          "Реализовал SEO-структуру и оптимизацию производительности.",
          "Развернул инфраструктуру на приватном VPS с контейнерами и Nginx.",
        ],
      },
      "mundo-app": {
        title: "Мобильное приложение MundoFigus",
        description:
          "Нативное мобильное приложение для бизнеса альбомов со стикерами Mundo Figus: каталог альбомов, учёт того, какие стикеры уже есть и какие ещё нужны, а также покупка и обмен недостающих с корзиной и оформлением заказа.",
        highlights: [
          "Собрал кроссплатформенное приложение на Flutter/Dart с Riverpod, GoRouter и безопасным локальным хранилищем для токенов авторизации.",
          "Спроектировал UX коллекционирования: каталог обложек по году выпуска, нумерованная сетка стикеров со статусами (есть / нет / только что получил) и корзина с subtotal и checkout.",
          "Отвечал за backend на FastAPI + PostgreSQL с SQLAlchemy/Alembic, кэшированием на Redis, платежами Mercado Pago и push-уведомлениями через Firebase Cloud Messaging.",
          "Выпустил через Docker Compose с Nginx, CI/CD-пайплайнами в Codemagic для Android-релизов и автоматическими in-app обновлениями.",
        ],
      },
      auction: {
        title: "Платформа Онлайн-Аукциона",
        description:
          "Backend-driven система аукциона в реальном времени на Django Channels и WebSockets.",
        highlights: [
          "Спроектировал устойчивый WebSocket-слой для мгновенных обновлений.",
          "Реализовал сложную логику ставок на backend.",
          "Контейнеризировал экосистему в Docker для масштабируемого продакшена.",
        ],
      },
      analytics: {
        title: "Корпоративный Аналитический Дашборд",
        description: "Система управления тикетами с адаптивными таблицами и админ-панелями.",
        highlights: [
          "Виртуализация таблиц для высокой производительности.",
          "Полностью адаптивный UI для мобильного администрирования.",
          "Интеграция со сложными ETL-пайплайнами backend.",
        ],
      },
      portfolio: {
        title: "Портфолио и Клиентские Сайты",
        description:
          "Высокопроизводительные маркетинговые сайты и личное портфолио с упором на SEO.",
        highlights: [
          "Lighthouse > 90 по ключевым метрикам.",
          "Полная доступность и адаптивность интерфейсов.",
          "Автоматизированные CI/CD пайплайны через GitHub Actions.",
        ],
      },
    },
  },
  zh: {
    label: "精选项目",
    titleA: "工程案例，",
    titleB: "不止是卡片。",
    subtitle:
      "几个由我负责架构、实现到上线全过程的项目，包含具体贡献与诚实的边界说明。",
    contributionsLabel: "我做了什么",
    stackLabel: "技术栈",
    archiveTitle: "更多作品",
    watchDemo: "观看演示",
    liveDemo: "在线演示",
    viewCode: "源代码",
    viewDetails: "查看详情",
    caseStudy: "阅读案例",
    items: {
      rentchain: {
        title: "RentChain — Cardano 租赁托管协议",
        description:
          "基于 Cardano 的租赁协议：押金托管、带不可变收据的租金收取，以及 2-of-3 争议解决。在 Cardano DevX Hackathon 2026 中与合伙人兼多年好友 Gonzalo Ranieri 共同完成。",
        highlights: [
          "使用 Aiken 设计并实现三个 Plutus V3 验证器（deposit_escrow、payment_schedule、payment），配套 109 项链上检查与 51 项 MeshJS 链下测试。",
          "押金只能按规则流转：双方同意释放、租期到期自动退还，或由 2-of-3 法定人数（房东、租客与作为验证器参数的固定仲裁人）共同裁决。",
          "每次付款都追加一条不可变收据。逾期标记无需权限且不移动资金，配合 10 分钟有效期与按租约绑定的付款输出，防止重复满足。",
          "Vite + React + TypeScript 租客与房东控制台，支持 CIP-30 钱包连接、实时链上读取，以及“账本仪器”风格设计系统（Iosevka 子集、实测对比度、通俗术语表）。",
          "部署在 preprod，脚本地址、policy ID 与交易均可在 Cardanoscan 验证；链上单次租金归集约 0.03 美元，商业模式为租金的 1–2% 或每套房每月 10 美元。",
        ],
      },
      dental: {
        title: "Nordental Pilar — 牙科诊所平台",
        description:
          "为布宜诺斯艾利斯省皮拉尔市 Nordental Pilar 口腔种植诊所（Dr. Oscar Alberto Canguillen）打造的品牌网站：诊疗项目、四步种植流程、诊所空间、常见问题与 WhatsApp 预约。",
        highlights: [
          "围绕清晰的编辑概念设计并搭建新网站：以专业判断、经验与时间解释种植牙，而不是通用的诊所文案。",
          "将四步种植流程（评估、植入、骨结合、牙冠）实现为无障碍标签页，并配以定制的技术插画。",
          "把诊疗项目、医生介绍、诊所空间与常见问题组织成面向患者的清晰叙事，以 WhatsApp 预约为主要转化路径。",
          "从 390px 手机到桌面端完整响应式，配置本地 SEO 元数据，并在 Vercel 上快速部署 Next.js。",
        ],
      },
      mundo: {
        title: "Mundo Figus Store",
        description: "以 SEO 为核心的全栈电商平台，从架构到部署端到端负责。",
        highlights: [
          "构建生产级架构，覆盖 SSR 店铺、REST API、鉴权与交易流程。",
          "实现 SEO 导向页面结构与性能优化策略。",
          "在私有 VPS 上完成容器化部署与自动化发布。",
        ],
      },
      "mundo-app": {
        title: "MundoFigus 移动应用",
        description:
          "为 Mundo Figus 贴纸册业务打造的原生移动应用：浏览专辑目录、追踪已拥有与仍缺少的贴纸，并通过内置购物车与结算完成购买或交换。",
        highlights: [
          "使用 Flutter/Dart 构建跨平台应用，采用 Riverpod 状态管理、GoRouter 路由与安全本地存储保存认证令牌。",
          "设计收藏体验：按发行年份的封面目录、带编号的贴纸网格（已有 / 缺少 / 刚获得）以及含小计与结算的购物车。",
          "负责 FastAPI + PostgreSQL 后端（SQLAlchemy / Alembic）、Redis 缓存、Mercado Pago 支付与 Firebase Cloud Messaging 推送通知。",
          "通过 Docker Compose 与 Nginx 部署，使用 Codemagic CI/CD 流水线产出 Android 版本并支持应用内自动更新。",
        ],
      },
      auction: {
        title: "实时拍卖平台",
        description: "基于 Django Channels 的实时拍卖系统，支持双向 WebSocket 通信。",
        highlights: [
          "设计了稳定的 WebSocket 架构以实现秒级更新。",
          "实现了由后端驱动的复杂竞价逻辑。",
          "使用 Docker 完整容器化以支持可扩展部署。",
        ],
      },
      analytics: {
        title: "企业分析看板",
        description: "工单管理系统，包含响应式数据网格与完整管理后台。",
        highlights: [
          "通过网格虚拟化提升性能。",
          "实现适配移动管理场景的响应式 UI。",
          "与复杂后端 ETL 流程完成集成。",
        ],
      },
      portfolio: {
        title: "个人作品集与客户站点",
        description: "高性能营销站点与个人作品集，聚焦 SEO 与核心性能指标。",
        highlights: [
          "Lighthouse 关键指标超过 90。",
          "实现可访问且响应式的界面设计。",
          "通过 GitHub Actions 构建自动化 CI/CD。",
        ],
      },
    },
  },
}
