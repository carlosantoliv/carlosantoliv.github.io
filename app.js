(function () {
  "use strict";

  var SOURCES = [
    { label: { en: "Freehire skill demand (2026)", es: "Demanda de skills en Freehire (2026)", pt: "Procura de skills na Freehire (2026)" }, href: "https://freehire.me/insights/skills/fullstack" },
    { label: { en: "Apiva full-stack report (2026)", es: "Informe full-stack de Apiva (2026)", pt: "Relatório full-stack da Apiva (2026)" }, href: "https://apiva.ai/reports/full-stack-engineer" },
    { label: { en: "Stack Overflow Survey 2025", es: "Encuesta de Stack Overflow 2025", pt: "Inquérito Stack Overflow 2025" }, href: "https://survey.stackoverflow.co/2025/technology" },
    { label: { en: "Upwork in-demand skills 2026", es: "Skills más demandadas en Upwork 2026", pt: "Skills mais procuradas na Upwork 2026" }, href: "https://investors.upwork.com/news-releases/news-release-details/upworks-demand-skills-2026-demand-top-ai-skills-more-doubles-ai" },
    { label: { en: "B2B SaaS metrics 2026", es: "Métricas B2B SaaS 2026", pt: "Métricas B2B SaaS 2026" }, href: "https://codeninety.com/reports/b2b-saas-development-metrics-2026" }
  ];

  var CASE_META = [
    { stack: ["NestJS", "React", "Expo", "PostgreSQL"], facts: { en: ["81 tables", "66 migrations", "3 clients"], es: ["81 tablas", "66 migraciones", "3 clientes"], pt: ["81 tabelas", "66 migrações", "3 clientes"] } },
    { stack: ["NestJS", "React", "Kotlin", "Media3"], facts: { en: ["3 apps", "Direct Play + HLS", "Metadata-only DB"], es: ["3 apps", "Direct Play + HLS", "BD solo metadatos"], pt: ["3 apps", "Direct Play + HLS", "BD só metadados"] } },
    { stack: ["Kotlin", "Compose", "NDK/JNI", "libretro"], facts: { en: ["4 systems", "TV + phone", "720p low-RAM target"], es: ["4 sistemas", "TV + móvil", "Objetivo 720p poca RAM"], pt: ["4 sistemas", "TV + telemóvel", "Alvo 720p pouca RAM"] } }
  ];

  var CASE_FLOW = {
    en: [
      {
        client: { title: "Web + 2 mobile apps", note: "React · Expo" },
        core: { title: "NestJS API", note: "JWT · RBAC · audit" },
        data: { title: "PostgreSQL", note: "81 tables · tenant storage" }
      },
      {
        client: { title: "Web + Android TV", note: "React · Kotlin" },
        core: { title: "NestJS API", note: "Catalog · signed tokens" },
        data: { title: "PostgreSQL + media", note: "Metadata · Range / HLS" }
      },
      {
        client: { title: "TV + phone UI", note: "Kotlin · Compose" },
        core: { title: "JNI + libretro", note: "SNES · SMS · CPS · Neo Geo" },
        data: { title: "Local + SAF", note: "USB · SMB · saves" }
      }
    ],
    es: [
      {
        client: { title: "Web + 2 apps móviles", note: "React · Expo" },
        core: { title: "API NestJS", note: "JWT · RBAC · auditoría" },
        data: { title: "PostgreSQL", note: "81 tablas · almacén por inquilino" }
      },
      {
        client: { title: "Web + Android TV", note: "React · Kotlin" },
        core: { title: "API NestJS", note: "Catálogo · tokens firmados" },
        data: { title: "PostgreSQL + media", note: "Metadatos · Range / HLS" }
      },
      {
        client: { title: "UI TV + móvil", note: "Kotlin · Compose" },
        core: { title: "JNI + libretro", note: "SNES · SMS · CPS · Neo Geo" },
        data: { title: "Local + SAF", note: "USB · SMB · saves" }
      }
    ],
    pt: [
      {
        client: { title: "Web + 2 apps móveis", note: "React · Expo" },
        core: { title: "API NestJS", note: "JWT · RBAC · auditoria" },
        data: { title: "PostgreSQL", note: "81 tabelas · armazenamento por inquilino" }
      },
      {
        client: { title: "Web + Android TV", note: "React · Kotlin" },
        core: { title: "API NestJS", note: "Catálogo · tokens assinados" },
        data: { title: "PostgreSQL + media", note: "Metadados · Range / HLS" }
      },
      {
        client: { title: "UI TV + telemóvel", note: "Kotlin · Compose" },
        core: { title: "JNI + libretro", note: "SNES · SMS · CPS · Neo Geo" },
        data: { title: "Local + SAF", note: "USB · SMB · saves" }
      }
    ]
  };

  var CONTACT_ICONS = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 5.5L20 7"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.6 8.8h3.4V20H4.6zM6.3 3.6a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10.2 8.8h3.3v1.5h.1c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.2 4.3 5V20h-3.4v-5.8c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V20h-3.5z"/></svg>',
    github: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>'
  };

  var I18N = {
    en: {
      metaTitle: "Full-Stack Developer · SaaS, Streaming & Android TV",
      metaDescription: "Full-stack developer building secure multi-tenant SaaS, media streaming and native Android TV products. Case studies for sysappescola, nossaflix and snes-retro-tv.",
      skip: "Skip to content",
      brandName: "Carlos Antoliv Dev",
      navLabel: "Primary",
      langLabel: "Language",
      themeToggle: "Toggle color theme",
      nav: { work: "Work", market: "Market fit", stack: "Stack", about: "About", contact: "Contact" },
      hero: {
        status: "Open to new projects",
        eyebrow: "Full-stack developer · SaaS, streaming & Android TV",
        title: "I build secure, high-performance products end to end.",
        lede: "From multi-tenant SaaS and media streaming to native Android TV emulation, I design APIs, ship interfaces, and tune performance on constrained hardware.",
        ctaWork: "View case studies",
        ctaContact: "Start a conversation",
        stats: ["3 production-style platforms", "API · Web · Mobile · TV", "EN · ES · PT", "Remote · UTC−3"]
      },
      market: {
        kicker: "Market fit",
        title: "What the market is hiring for — and where I deliver",
        lede: "2026 hiring signals concentrate on API design, React/TypeScript, PostgreSQL, cloud/CI-CD and secure multi-tenant SaaS. Each block maps that demand to work I have actually shipped.",
        sourcesLabel: "Market signals:",
        items: [
          { tag: "APIs", title: "API design & integration", body: "REST APIs with NestJS, JWT auth, DTO validation, guarded routes and OpenAPI documentation.", project: "sysappescola · nossaflix" },
          { tag: "Frontend", title: "React & TypeScript interfaces", body: "React 18 + Vite apps with authentication, profiles, admin panels and a media player.", project: "sysappescola · nossaflix web" },
          { tag: "Data", title: "PostgreSQL & data modeling", body: "Normalized schemas, migrations and constraints — including an 81-table multi-tenant model.", project: "sysappescola · nossaflix" },
          { tag: "SaaS", title: "Multi-tenant SaaS & security", body: "Tenant isolation, RBAC, audit logging, scrypt-hashed secrets and 404-not-403 access rules.", project: "sysappescola" },
          { tag: "DevOps", title: "Cloud, Docker & CI/CD", body: "GitHub Actions pipeline: install, migrate, seed, typecheck, lint, test and build.", project: "sysappescola CI" },
          { tag: "Media", title: "Streaming & media performance", body: "Direct Play over HTTP Range, HLS fallback via FFmpeg, signed playback tokens and a metadata-only database.", project: "nossaflix" },
          { tag: "Native", title: "Kotlin, Android TV & native performance", body: "Compose for TV, NDK/JNI, libretro cores and measured tuning for 720p low-RAM devices.", project: "snes-retro-tv" },
          { tag: "UX", title: "Accessibility & couch UX", body: "Focus management, spatial navigation and clear layouts for TVs, phones and older users.", project: "all three products" }
        ]
      },
      work: {
        kicker: "Case studies",
        title: "Selected work",
        lede: "Three self-directed products that exercise the full stack: multi-tenant SaaS, a home streaming platform and a native retro emulator for Android TV.",
        problemLabel: "Problem",
        builtLabel: "What I built",
        stackLabel: "Stack",
        archLabel: "Architecture",
        demonstratesLabel: "What it demonstrates",
        confidential: "Confidentiality: these case studies describe architecture and capabilities at a level that is safe to share. Client data, credentials, proprietary assets, ROMs and BIOS files are omitted.",
        cases: [
          {
            tag: "Multi-tenant SaaS",
            name: "sysappescola",
            status: "School–family communication platform",
            summary: "An official channel between schools and families: a timeline of moments, official announcements with read receipts, image consent, authorizations, events and messaging — with a web admin and two mobile apps (guardians and staff).",
            problem: "Schools relied on paper, informal chat groups and notes, so important information was lost and families had little visibility into daily school life.",
            built: [
              "Multi-tenant NestJS API with tenant isolation, RBAC and an audit trail",
              "React web admin for direction, secretariat and staff",
              "Two Expo mobile apps: one for guardians and one for school staff",
              "PostgreSQL schema (81 tables, 66 migrations) modelling students, guardians, classes and content",
              "Consent-aware photo publishing and read-confirmed announcements"
            ],
            demonstrates: "Multi-tenant SaaS architecture, secure API design, relational modelling, mobile delivery and CI discipline.",
            note: "Not a school ERP or management system — it is a relationship, communication and routine-sharing tool."
          },
          {
            tag: "Streaming platform",
            name: "nossaflix",
            status: "Home streaming, built from the ground up",
            summary: "A Netflix-style home platform with its own catalog and playback — no third-party media server. A NestJS API owns catalog, profiles, history and permissions, with React web and Android TV clients.",
            problem: "The family wanted a single, polished place to browse and watch a local library, with profiles, parental controls and resume, without depending on an external media server.",
            built: [
              "NestJS API as the single authority for catalog, profiles, history and permissions",
              "Own streaming: Direct Play with HTTP Range and HLS fallback via FFmpeg",
              "Short-lived HMAC-signed playback tokens bound to user and file",
              "React/Vite web app with catalog, details, player, subtitles and resume",
              "Android TV client (Kotlin, Leanback, Media3); PostgreSQL stores metadata only"
            ],
            demonstrates: "Media and streaming development, API security, React UX and Android TV client work.",
            note: "Phases 1–6 delivered; the TV prototype is validated by builds, tests and real calls, with physical-TV testing still pending. No mobile app yet."
          },
          {
            tag: "Native Android TV",
            name: "snes-retro-tv · Central Retro",
            status: "Retro emulator for low-RAM TVs",
            summary: "A cosy couch-style front end and emulator for Android TV and phone, tuned for 720p devices with about 1 GB of RAM. Supports SNES, Master System/Game Gear, CPS-1/CPS-2 arcade and Neo Geo, with PSX in progress.",
            problem: "Low-RAM smart TVs struggle with smooth emulation and usable couch navigation, and most setups assume a powerful device or a desktop.",
            built: [
              "Kotlin + Compose for TV UI with spatial focus and per-console control remapping",
              "libretro cores compiled via NDK/JNI (SNES, SMS family, CPS-1/2, Neo Geo)",
              "Local, USB and SMB game libraries, covers and save states",
              "Backup/restore and ZIP export/import of save states via the Storage Access Framework",
              "Performance diagnostics: FPS, core/render time, audio underruns and RAM"
            ],
            demonstrates: "NDK/JNI, real-time audio/video, performance tuning on constrained hardware and TV-first UX.",
            note: "PSX is integrated but not yet validated at runtime, and the app never ships games, BIOS or official artwork. Arcade cores carry non-commercial licenses that require review before distribution."
          }
        ]
      },
      stack: {
        kicker: "Toolbox",
        title: "Stack",
        lede: "The technologies I reach for across the three products, from API to native core.",
        groups: [
          { name: "Backend", items: ["NestJS", "Node.js", "TypeScript", "REST", "JWT", "TypeORM", "Validation"] },
          { name: "Frontend", items: ["React 18", "Vite", "TypeScript", "Responsive UI", "Accessibility"] },
          { name: "Mobile & TV", items: ["Expo / React Native", "Kotlin", "Compose for TV", "Leanback", "Media3"] },
          { name: "Data", items: ["PostgreSQL", "Migrations", "Constraints", "Indexing"] },
          { name: "Native", items: ["NDK", "JNI", "C/C++", "libretro cores", "GLES"] },
          { name: "Operations", items: ["GitHub Actions", "CI/CD", "Linting", "Unit & e2e tests", "Docker-ready"] }
        ]
      },
      about: {
        kicker: "About",
        title: "About me",
        body: "I am a full-stack developer who likes owning a product from schema to screen — and then making it fast, secure and pleasant on the hardware people actually own. My work spans multi-tenant SaaS, media streaming, mobile and native Android TV, with a bias toward privacy, clear APIs and measurable performance.",
        principles: ["Security and tenant isolation as defaults", "Performance budgets, not guesswork", "Clear APIs and honest documentation", "Privacy-preserving, consent-aware features"]
      },
      contact: {
        kicker: "Contact",
        title: "Let's work together",
        lede: "Available for full-stack, API-heavy and Android TV projects. I usually reply within one business day.",
        pdf: "Download PDF",
        copyEmail: "Copy email",
        copied: "Copied!",
        print: "Print / Save PDF",
        links: [
          { label: "Email", value: "carlosantolivdev@gmail.com", href: "mailto:carlosantolivdev@gmail.com" },
          { label: "LinkedIn", value: "linkedin.com/in/carlosantoliv", href: "https://www.linkedin.com/in/carlosantoliv/" },
          { label: "GitHub", value: "github.com/carlosantoliv", href: "https://github.com/carlosantoliv" },
          { label: "Location", value: "São João de Meriti, Rio de Janeiro · Brazil", href: "" }
        ]
      },
      footer: {
        text: "Designed and built as a fast, accessible static site.",
        meta: "© 2026 Carlos Antoliv Dev. All rights reserved."
      }
    },

    es: {
      metaTitle: "Desarrollador Full-Stack · SaaS, Streaming y Android TV",
      metaDescription: "Desarrollador full-stack que construye SaaS multi-inquilino seguro, streaming y productos nativos para Android TV. Casos de estudio de sysappescola, nossaflix y snes-retro-tv.",
      skip: "Saltar al contenido",
      brandName: "Carlos Antoliv Dev",
      navLabel: "Principal",
      langLabel: "Idioma",
      themeToggle: "Cambiar tema de color",
      nav: { work: "Trabajo", market: "Encaje de mercado", stack: "Stack", about: "Sobre mí", contact: "Contacto" },
      hero: {
        status: "Abierto a nuevos proyectos",
        eyebrow: "Desarrollador full-stack · SaaS, streaming y Android TV",
        title: "Construyo productos seguros y de alto rendimiento de principio a fin.",
        lede: "Desde SaaS multi-inquilino y streaming hasta emulación nativa en Android TV, diseño APIs, entrego interfaces y optimizo el rendimiento en hardware limitado.",
        ctaWork: "Ver casos de estudio",
        ctaContact: "Hablemos",
        stats: ["3 plataformas de nivel producción", "API · Web · Móvil · TV", "EN · ES · PT", "Remoto · UTC−3"]
      },
      market: {
        kicker: "Encaje de mercado",
        title: "Lo que el mercado contrata — y dónde aporto",
        lede: "Las señales de contratación de 2026 se concentran en diseño de APIs, React/TypeScript, PostgreSQL, cloud/CI-CD y SaaS multi-inquilino seguro. Cada bloque conecta esa demanda con trabajo que ya he entregado.",
        sourcesLabel: "Señales de mercado:",
        items: [
          { tag: "APIs", title: "Diseño e integración de APIs", body: "APIs REST con NestJS, autenticación JWT, validación de DTO, rutas protegidas y documentación OpenAPI.", project: "sysappescola · nossaflix" },
          { tag: "Frontend", title: "Interfaces React y TypeScript", body: "Aplicaciones React 18 + Vite con autenticación, perfiles, paneles de administración y reproductor multimedia.", project: "sysappescola · web de nossaflix" },
          { tag: "Datos", title: "PostgreSQL y modelado de datos", body: "Esquemas normalizados, migraciones y restricciones, incluido un modelo multi-inquilino de 81 tablas.", project: "sysappescola · nossaflix" },
          { tag: "SaaS", title: "SaaS multi-inquilino y seguridad", body: "Aislamiento por inquilino, RBAC, registro de auditoría, secretos con hash scrypt y reglas de acceso 404 en lugar de 403.", project: "sysappescola" },
          { tag: "DevOps", title: "Cloud, Docker y CI/CD", body: "Pipeline en GitHub Actions: instalación, migraciones, seed, typecheck, lint, tests y build.", project: "CI de sysappescola" },
          { tag: "Media", title: "Streaming y rendimiento multimedia", body: "Direct Play por HTTP Range, fallback HLS con FFmpeg, tokens de reproducción firmados y base de datos solo con metadatos.", project: "nossaflix" },
          { tag: "Nativo", title: "Kotlin, Android TV y rendimiento nativo", body: "Compose para TV, NDK/JNI, núcleos libretro y ajuste medido para dispositivos 720p con poca RAM.", project: "snes-retro-tv" },
          { tag: "UX", title: "Accesibilidad y experiencia de sofá", body: "Gestión de foco, navegación espacial y diseños claros para TV, móvil y usuarios mayores.", project: "los tres productos" }
        ]
      },
      work: {
        kicker: "Casos de estudio",
        title: "Trabajo seleccionado",
        lede: "Tres productos propios que cubren todo el stack: SaaS multi-inquilino, una plataforma de streaming doméstica y un emulador retro nativo para Android TV.",
        problemLabel: "Problema",
        builtLabel: "Qué construí",
        stackLabel: "Stack",
        archLabel: "Arquitectura",
        demonstratesLabel: "Qué demuestra",
        confidential: "Confidencialidad: estos casos describen arquitectura y capacidades a un nivel seguro para compartir. Se omiten datos de clientes, credenciales, activos propietarios, ROMs y archivos BIOS.",
        cases: [
          {
            tag: "SaaS multi-inquilino",
            name: "sysappescola",
            status: "Plataforma de comunicación escuela-familia",
            summary: "Un canal oficial entre escuelas y familias: una línea de tiempo de momentos, comunicados oficiales con confirmación de lectura, consentimiento de imagen, autorizaciones, eventos y mensajería, con panel web y dos apps móviles (familias y personal).",
            problem: "Las escuelas dependían de papel, grupos informales de chat y notas, por lo que se perdía información importante y las familias tenían poca visibilidad de la rutina escolar.",
            built: [
              "API NestJS multi-inquilino con aislamiento, RBAC y registro de auditoría",
              "Panel web en React para dirección, secretaría y personal",
              "Dos apps móviles Expo: una para familias y otra para el personal",
              "Esquema PostgreSQL (81 tablas, 66 migraciones) para alumnos, responsables, clases y contenido",
              "Publicación de fotos con consentimiento y comunicados con lectura confirmada"
            ],
            demonstrates: "Arquitectura SaaS multi-inquilino, diseño de APIs seguras, modelado relacional, entrega móvil y disciplina de CI.",
            note: "No es un ERP ni un sistema de gestión escolar: es una herramienta de relación, comunicación y difusión de la rutina."
          },
          {
            tag: "Streaming",
            name: "nossaflix",
            status: "Streaming doméstico creado desde cero",
            summary: "Una plataforma doméstica al estilo Netflix con catálogo y reproducción propios, sin servidor multimedia de terceros. Una API NestJS controla catálogo, perfiles, historial y permisos, con clientes web en React y Android TV.",
            problem: "La familia quería un único lugar cuidado para explorar y ver su biblioteca local, con perfiles, control parental y reanudación, sin depender de un servidor multimedia externo.",
            built: [
              "API NestJS como autoridad única de catálogo, perfiles, historial y permisos",
              "Streaming propio: Direct Play con HTTP Range y fallback HLS con FFmpeg",
              "Tokens de reproducción HMAC de corta duración vinculados a usuario y archivo",
              "Web React/Vite con catálogo, detalles, reproductor, subtítulos y reanudación",
              "Cliente Android TV (Kotlin, Leanback, Media3); PostgreSQL guarda solo metadatos"
            ],
            demonstrates: "Desarrollo de medios y streaming, seguridad de APIs, UX en React y desarrollo de clientes Android TV.",
            note: "Fases 1–6 entregadas; el prototipo de TV está validado con builds, tests y llamadas reales, pero falta probar en una TV física. Aún no hay app móvil."
          },
          {
            tag: "Android TV nativo",
            name: "snes-retro-tv · Central Retro",
            status: "Emulador retro para TVs con poca RAM",
            summary: "Un front-end y emulador estilo sofá para Android TV y móvil, ajustado a dispositivos 720p con cerca de 1 GB de RAM. Soporta SNES, Master System/Game Gear, arcade CPS-1/CPS-2 y Neo Geo, con PSX en progreso.",
            problem: "Las smart TVs con poca RAM sufren para emular con fluidez y ofrecer una navegación de sofá usable, y la mayoría de configuraciones asumen un dispositivo potente o un PC.",
            built: [
              "UI Kotlin + Compose para TV con foco espacial y remapeo de controles por consola",
              "Núcleos libretro compilados con NDK/JNI (SNES, familia SMS, CPS-1/2, Neo Geo)",
              "Bibliotecas local, USB y SMB, carátulas y save states",
              "Backup/restauración y exportación/importación ZIP de save states vía Storage Access Framework",
              "Diagnóstico de rendimiento: FPS, tiempo de core/render, underruns de audio y RAM"
            ],
            demonstrates: "NDK/JNI, audio y vídeo en tiempo real, ajuste de rendimiento en hardware limitado y UX pensada para TV.",
            note: "PSX está integrado pero aún no validado en ejecución, y la app nunca incluye juegos, BIOS ni arte oficial. Los núcleos arcade tienen licencias no comerciales que exigen revisión antes de distribuir."
          }
        ]
      },
      stack: {
        kicker: "Herramientas",
        title: "Stack",
        lede: "Las tecnologías que uso en los tres productos, desde la API hasta el núcleo nativo.",
        groups: [
          { name: "Backend", items: ["NestJS", "Node.js", "TypeScript", "REST", "JWT", "TypeORM", "Validación"] },
          { name: "Frontend", items: ["React 18", "Vite", "TypeScript", "UI responsiva", "Accesibilidad"] },
          { name: "Móvil y TV", items: ["Expo / React Native", "Kotlin", "Compose for TV", "Leanback", "Media3"] },
          { name: "Datos", items: ["PostgreSQL", "Migraciones", "Restricciones", "Indexación"] },
          { name: "Nativo", items: ["NDK", "JNI", "C/C++", "Núcleos libretro", "GLES"] },
          { name: "Operaciones", items: ["GitHub Actions", "CI/CD", "Lint", "Tests unitarios y e2e", "Listo para Docker"] }
        ]
      },
      about: {
        kicker: "Sobre mí",
        title: "Sobre mí",
        body: "Soy un desarrollador full-stack al que le gusta hacerse cargo de un producto desde el esquema hasta la pantalla, y luego hacerlo rápido, seguro y agradable en el hardware que la gente realmente tiene. Mi trabajo abarca SaaS multi-inquilino, streaming, móvil y Android TV nativo, con preferencia por la privacidad, APIs claras y rendimiento medible.",
        principles: ["Seguridad y aislamiento por inquilino por defecto", "Presupuestos de rendimiento, no suposiciones", "APIs claras y documentación honesta", "Funciones que respetan la privacidad y el consentimiento"]
      },
      contact: {
        kicker: "Contacto",
        title: "Trabajemos juntos",
        lede: "Disponible para proyectos full-stack, con fuerte componente de API y Android TV. Suelo responder en un día hábil.",
        pdf: "Descargar PDF",
        copyEmail: "Copiar correo",
        copied: "¡Copiado!",
        print: "Imprimir / Guardar PDF",
        links: [
          { label: "Correo", value: "carlosantolivdev@gmail.com", href: "mailto:carlosantolivdev@gmail.com" },
          { label: "LinkedIn", value: "linkedin.com/in/carlosantoliv", href: "https://www.linkedin.com/in/carlosantoliv/" },
          { label: "GitHub", value: "github.com/carlosantoliv", href: "https://github.com/carlosantoliv" },
          { label: "Ubicación", value: "São João de Meriti, Rio de Janeiro · Brasil", href: "" }
        ]
      },
      footer: {
        text: "Diseñado y construido como un sitio estático, rápido y accesible.",
        meta: "© 2026 Carlos Antoliv Dev. Todos los derechos reservados."
      }
    },

    pt: {
      metaTitle: "Desenvolvedor Full-Stack · SaaS, Streaming e Android TV",
      metaDescription: "Desenvolvedor full-stack que constrói SaaS multi-inquilino seguro, streaming e produtos nativos para Android TV. Casos de estudo de sysappescola, nossaflix e snes-retro-tv.",
      skip: "Saltar para o conteúdo",
      brandName: "Carlos Antoliv Dev",
      navLabel: "Principal",
      langLabel: "Idioma",
      themeToggle: "Alternar tema de cor",
      nav: { work: "Trabalho", market: "Ajuste ao mercado", stack: "Stack", about: "Sobre", contact: "Contacto" },
      hero: {
        status: "Disponível para novos projetos",
        eyebrow: "Desenvolvedor full-stack · SaaS, streaming e Android TV",
        title: "Construo produtos seguros e de alto desempenho de ponta a ponta.",
        lede: "Do SaaS multi-inquilino e streaming à emulação nativa em Android TV, desenho APIs, entrego interfaces e otimizo o desempenho em hardware limitado.",
        ctaWork: "Ver casos de estudo",
        ctaContact: "Falar comigo",
        stats: ["3 plataformas com padrão de produção", "API · Web · Móvel · TV", "EN · ES · PT", "Remoto · UTC−3"]
      },
      market: {
        kicker: "Ajuste ao mercado",
        title: "O que o mercado contrata — e onde entrego",
        lede: "Os sinais de contratação de 2026 concentram-se em desenho de APIs, React/TypeScript, PostgreSQL, cloud/CI-CD e SaaS multi-inquilino seguro. Cada bloco liga essa procura a trabalho que já entreguei.",
        sourcesLabel: "Sinais de mercado:",
        items: [
          { tag: "APIs", title: "Desenho e integração de APIs", body: "APIs REST com NestJS, autenticação JWT, validação de DTO, rotas protegidas e documentação OpenAPI.", project: "sysappescola · nossaflix" },
          { tag: "Frontend", title: "Interfaces React e TypeScript", body: "Aplicações React 18 + Vite com autenticação, perfis, painéis de administração e leitor de media.", project: "sysappescola · web do nossaflix" },
          { tag: "Dados", title: "PostgreSQL e modelação de dados", body: "Esquemas normalizados, migrações e restrições, incluindo um modelo multi-inquilino de 81 tabelas.", project: "sysappescola · nossaflix" },
          { tag: "SaaS", title: "SaaS multi-inquilino e segurança", body: "Isolamento por inquilino, RBAC, registo de auditoria, segredos com hash scrypt e regras de acesso 404 em vez de 403.", project: "sysappescola" },
          { tag: "DevOps", title: "Cloud, Docker e CI/CD", body: "Pipeline em GitHub Actions: instalação, migrações, seed, typecheck, lint, testes e build.", project: "CI do sysappescola" },
          { tag: "Media", title: "Streaming e desempenho de media", body: "Direct Play por HTTP Range, fallback HLS com FFmpeg, tokens de reprodução assinados e base de dados apenas com metadados.", project: "nossaflix" },
          { tag: "Nativo", title: "Kotlin, Android TV e desempenho nativo", body: "Compose para TV, NDK/JNI, núcleos libretro e afinação medida para dispositivos 720p com pouca RAM.", project: "snes-retro-tv" },
          { tag: "UX", title: "Acessibilidade e experiência de sala", body: "Gestão de foco, navegação espacial e layouts claros para TV, telemóvel e utilizadores mais velhos.", project: "os três produtos" }
        ]
      },
      work: {
        kicker: "Casos de estudo",
        title: "Trabalho selecionado",
        lede: "Três produtos próprios que percorrem todo o stack: SaaS multi-inquilino, uma plataforma de streaming doméstica e um emulador retrô nativo para Android TV.",
        problemLabel: "Problema",
        builtLabel: "O que construí",
        stackLabel: "Stack",
        archLabel: "Arquitetura",
        demonstratesLabel: "O que demonstra",
        confidential: "Confidencialidade: estes casos descrevem arquitetura e capacidades a um nível seguro para partilhar. São omitidos dados de clientes, credenciais, ativos proprietários, ROMs e ficheiros BIOS.",
        cases: [
          {
            tag: "SaaS multi-inquilino",
            name: "sysappescola",
            status: "Plataforma de comunicação escola-família",
            summary: "Um canal oficial entre escolas e famílias: uma linha temporal de momentos, comunicados oficiais com confirmação de leitura, consentimento de imagem, autorizações, eventos e mensagens, com painel web e duas apps móveis (famílias e pessoal).",
            problem: "As escolas dependiam de papel, grupos informais de chat e recados, pelo que informação importante se perdia e as famílias tinham pouca visibilidade da rotina escolar.",
            built: [
              "API NestJS multi-inquilino com isolamento, RBAC e registo de auditoria",
              "Painel web em React para direção, secretaria e pessoal",
              "Duas apps móveis Expo: uma para famílias e outra para o pessoal",
              "Esquema PostgreSQL (81 tabelas, 66 migrações) para alunos, encarregados, turmas e conteúdo",
              "Publicação de fotos com consentimento e comunicados com leitura confirmada"
            ],
            demonstrates: "Arquitetura SaaS multi-inquilino, desenho de APIs seguras, modelação relacional, entrega móvel e disciplina de CI.",
            note: "Não é um ERP nem um sistema de gestão escolar: é uma ferramenta de relação, comunicação e partilha da rotina."
          },
          {
            tag: "Streaming",
            name: "nossaflix",
            status: "Streaming doméstico criado de raiz",
            summary: "Uma plataforma doméstica ao estilo Netflix com catálogo e reprodução próprios, sem servidor de media de terceiros. Uma API NestJS controla catálogo, perfis, histórico e permissões, com clientes web em React e Android TV.",
            problem: "A família queria um único lugar cuidado para explorar e ver a biblioteca local, com perfis, controlo parental e retoma, sem depender de um servidor de media externo.",
            built: [
              "API NestJS como autoridade única de catálogo, perfis, histórico e permissões",
              "Streaming próprio: Direct Play com HTTP Range e fallback HLS com FFmpeg",
              "Tokens de reprodução HMAC de curta duração ligados a utilizador e ficheiro",
              "Web React/Vite com catálogo, detalhes, leitor, legendas e retoma",
              "Cliente Android TV (Kotlin, Leanback, Media3); o PostgreSQL guarda apenas metadados"
            ],
            demonstrates: "Desenvolvimento de media e streaming, segurança de APIs, UX em React e desenvolvimento de clientes Android TV.",
            note: "Fases 1–6 entregues; o protótipo de TV está validado com builds, testes e chamadas reais, mas falta testar numa TV física. Ainda não há app móvel."
          },
          {
            tag: "Android TV nativo",
            name: "snes-retro-tv · Central Retro",
            status: "Emulador retrô para TVs com pouca RAM",
            summary: "Um front-end e emulador ao estilo de sala para Android TV e telemóvel, afinado para dispositivos 720p com cerca de 1 GB de RAM. Suporta SNES, Master System/Game Gear, arcade CPS-1/CPS-2 e Neo Geo, com PSX em progresso.",
            problem: "As smart TVs com pouca RAM têm dificuldade em emular com fluidez e oferecer uma navegação de sala utilizável, e a maioria das configurações assume um dispositivo potente ou um PC.",
            built: [
              "UI Kotlin + Compose para TV com foco espacial e remapeamento de controlos por consola",
              "Núcleos libretro compilados com NDK/JNI (SNES, família SMS, CPS-1/2, Neo Geo)",
              "Bibliotecas local, USB e SMB, capas e save states",
              "Backup/restauro e exportação/importação ZIP de save states via Storage Access Framework",
              "Diagnóstico de desempenho: FPS, tempo de core/render, underruns de áudio e RAM"
            ],
            demonstrates: "NDK/JNI, áudio e vídeo em tempo real, afinação de desempenho em hardware limitado e UX pensada para TV.",
            note: "PSX está integrado mas ainda não validado em execução, e a app nunca inclui jogos, BIOS ou arte oficial. Os núcleos arcade têm licenças não comerciais que exigem revisão antes de distribuir."
          }
        ]
      },
      stack: {
        kicker: "Ferramentas",
        title: "Stack",
        lede: "As tecnologias que uso nos três produtos, da API ao núcleo nativo.",
        groups: [
          { name: "Backend", items: ["NestJS", "Node.js", "TypeScript", "REST", "JWT", "TypeORM", "Validação"] },
          { name: "Frontend", items: ["React 18", "Vite", "TypeScript", "UI responsiva", "Acessibilidade"] },
          { name: "Móvel e TV", items: ["Expo / React Native", "Kotlin", "Compose for TV", "Leanback", "Media3"] },
          { name: "Dados", items: ["PostgreSQL", "Migrações", "Restrições", "Indexação"] },
          { name: "Nativo", items: ["NDK", "JNI", "C/C++", "Núcleos libretro", "GLES"] },
          { name: "Operações", items: ["GitHub Actions", "CI/CD", "Lint", "Testes unitários e e2e", "Pronto para Docker"] }
        ]
      },
      about: {
        kicker: "Sobre",
        title: "Sobre mim",
        body: "Sou desenvolvedor full-stack e gosto de assumir um produto do esquema ao ecrã — e depois torná-lo rápido, seguro e agradável no hardware que as pessoas realmente têm. O meu trabalho abrange SaaS multi-inquilino, streaming, móvel e Android TV nativo, com preferência por privacidade, APIs claras e desempenho mensurável.",
        principles: ["Segurança e isolamento por inquilino por omissão", "Orçamentos de desempenho, não suposições", "APIs claras e documentação honesta", "Funcionalidades que respeitam a privacidade e o consentimento"]
      },
      contact: {
        kicker: "Contacto",
        title: "Vamos trabalhar juntos",
        lede: "Disponível para projetos full-stack, com forte componente de API e Android TV. Costumo responder num dia útil.",
        pdf: "Descarregar PDF",
        copyEmail: "Copiar email",
        copied: "Copiado!",
        print: "Imprimir / Guardar PDF",
        links: [
          { label: "Email", value: "carlosantolivdev@gmail.com", href: "mailto:carlosantolivdev@gmail.com" },
          { label: "LinkedIn", value: "linkedin.com/in/carlosantoliv", href: "https://www.linkedin.com/in/carlosantoliv/" },
          { label: "GitHub", value: "github.com/carlosantoliv", href: "https://github.com/carlosantoliv" },
          { label: "Localização", value: "São João de Meriti, Rio de Janeiro · Brasil", href: "" }
        ]
      },
      footer: {
        text: "Concebido e construído como site estático, rápido e acessível.",
        meta: "© 2026 Carlos Antoliv Dev. Todos os direitos reservados."
      }
    }
  };

  var SUPPORTED = ["en", "es", "pt"];
  var STORAGE_KEY = "portfolio-lang";
  var current = "en";

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function setText(id, value) {
    var node = $(id);
    if (node) node.textContent = value;
  }

  function copyPlainText(text, done) {
    function fallback() {
      var area = el("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(area);
      done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {}
  }

  var THEME_KEY = "portfolio-theme";

  function setTheme(theme) {
    var dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    var button = $("themeToggle");
    if (button) button.setAttribute("aria-pressed", dark ? "true" : "false");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#100f0c" : "#f3eee3");
    safeSet(THEME_KEY, dark ? "dark" : "light");
  }

  function initTheme() {
    var saved = safeGet(THEME_KEY);
    setTheme(saved === "dark" ? "dark" : "light");
    var button = $("themeToggle");
    if (button) {
      button.addEventListener("click", function () {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        setTheme(isDark ? "light" : "dark");
      });
    }
  }

  function detectLang() {
    var saved = safeGet(STORAGE_KEY);
    if (saved && I18N[saved]) return saved;
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("es") === 0) return "es";
    if (nav.indexOf("pt") === 0) return "pt";
    return "en";
  }

  function updateActiveNav() {
    var nav = $("primaryNav");
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var items = [];
    links.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      var section = document.getElementById(href.slice(1));
      if (section) items.push({ link: link, section: section });
    });
    items.sort(function (a, b) {
      return a.section.offsetTop - b.section.offsetTop;
    });
    var threshold = (window.innerHeight || document.documentElement.clientHeight) * 0.38;
    var active = null;
    items.forEach(function (item) {
      if (item.section.getBoundingClientRect().top <= threshold) active = item;
    });
    items.forEach(function (item) {
      var on = item === active;
      item.link.classList.toggle("is-active", on);
      if (on) item.link.setAttribute("aria-current", "true");
      else item.link.removeAttribute("aria-current");
    });
  }

  function renderMarket(t) {
    var grid = $("marketGrid");
    clear(grid);
    t.market.items.forEach(function (item) {
      var card = el("article", "market-card");
      card.appendChild(el("span", "tag", item.tag));
      card.appendChild(el("h3", null, item.title));
      card.appendChild(el("p", null, item.body));
      card.appendChild(el("span", "project", item.project));
      grid.appendChild(card);
    });

    var sources = $("sources");
    clear(sources);
    SOURCES.forEach(function (source) {
      var li = el("li");
      var link = el("a", null, source.label[current]);
      link.href = source.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      li.appendChild(link);
      sources.appendChild(li);
    });
  }

  var revealObserver = null;

  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }

  function observeReveals() {
    var cards = document.querySelectorAll(".case");
    cards.forEach(function (card) {
      if (!revealObserver) {
        card.classList.add("is-visible");
      } else if (!card.classList.contains("is-visible")) {
        revealObserver.observe(card);
      }
    });
    revealInView();
  }

  function revealInView() {
    var cards = document.querySelectorAll(".case:not(.is-visible)");
    var vh = window.innerHeight || document.documentElement.clientHeight;
    cards.forEach(function (card) {
      var rect = card.getBoundingClientRect();
      if (rect.top < vh * 0.92 && rect.bottom > 0) {
        card.classList.add("is-visible");
        if (revealObserver) revealObserver.unobserve(card);
      }
    });
  }

  function renderCases(t, lang) {
    var container = $("cases");
    if (revealObserver) {
      container.querySelectorAll(".case").forEach(function (card) {
        revealObserver.unobserve(card);
      });
    }
    clear(container);
    t.work.cases.forEach(function (item, index) {
      var article = el("article", "case");
      var number = String(index + 1).padStart(2, "0");
      var indexEl = el("span", "case-index", number);
      indexEl.setAttribute("aria-hidden", "true");
      article.appendChild(indexEl);

      var head = el("div", "case-head");
      head.appendChild(el("span", "case-tag", item.tag));
      head.appendChild(el("h3", null, item.name));
      head.appendChild(el("span", "case-status", item.status));
      article.appendChild(head);

      article.appendChild(el("p", "case-summary", item.summary));

      var meta = CASE_META[index];
      if (meta && meta.stack && meta.stack.length) {
        var tech = el("div", "case-tech");
        tech.appendChild(el("span", "case-tech-label", t.work.stackLabel));
        meta.stack.forEach(function (name) {
          tech.appendChild(el("span", "chip", name));
        });
        var facts = meta.facts && meta.facts[lang];
        if (facts && facts.length) {
          facts.forEach(function (fact) {
            tech.appendChild(el("span", "chip chip-fact", fact));
          });
        }
        article.appendChild(tech);
      }

      var flow = CASE_FLOW[lang] && CASE_FLOW[lang][index];
      if (flow) {
        var fig = el("figure", "case-flow");
        fig.appendChild(el("figcaption", "case-flow-label", t.work.archLabel));
        var row = el("div", "flow-row");
        [flow.client, flow.core, flow.data].forEach(function (node, i) {
          if (i > 0) {
            var arrow = el("span", "flow-arrow", "→");
            arrow.setAttribute("aria-hidden", "true");
            row.appendChild(arrow);
          }
          var col = el("div", "flow-col");
          var box = el("span", "flow-node" + (i === 1 ? " flow-core" : ""));
          box.appendChild(el("strong", null, node.title));
          box.appendChild(el("small", null, node.note));
          col.appendChild(box);
          row.appendChild(col);
        });
        fig.appendChild(row);
        article.appendChild(fig);
      }

      var grid = el("div", "case-grid");

      var problemBlock = el("div", "case-block");
      problemBlock.appendChild(el("h4", null, t.work.problemLabel));
      problemBlock.appendChild(el("p", null, item.problem));
      grid.appendChild(problemBlock);

      var builtBlock = el("div", "case-block");
      builtBlock.appendChild(el("h4", null, t.work.builtLabel));
      var list = el("ul", "built-list");
      item.built.forEach(function (point) {
        list.appendChild(el("li", null, point));
      });
      builtBlock.appendChild(list);
      grid.appendChild(builtBlock);

      article.appendChild(grid);

      var foot = el("div", "case-foot");
      var demo = el("p", "demo");
      demo.appendChild(el("strong", null, t.work.demonstratesLabel + ": "));
      demo.appendChild(document.createTextNode(item.demonstrates));
      foot.appendChild(demo);
      if (item.note) foot.appendChild(el("p", "note", item.note));
      article.appendChild(foot);

      container.appendChild(article);
    });
    observeReveals();
  }

  function renderStack(t) {
    var grid = $("stackGrid");
    clear(grid);
    t.stack.groups.forEach(function (group) {
      var card = el("article", "stack-card");
      card.appendChild(el("h3", null, group.name));
      var chips = el("div", "chips");
      group.items.forEach(function (item) {
        chips.appendChild(el("span", "chip", item));
      });
      card.appendChild(chips);
      grid.appendChild(card);
    });
  }

  function renderPrinciples(t) {
    var list = $("principles");
    clear(list);
    t.about.principles.forEach(function (principle) {
      list.appendChild(el("li", null, principle));
    });
  }

  function contactKind(item) {
    if (item.href && item.href.indexOf("mailto:") === 0) return "mail";
    if (item.href && item.href.indexOf("linkedin") !== -1) return "linkedin";
    if (item.href && item.href.indexOf("github") !== -1) return "github";
    return "pin";
  }

  function renderContact(t) {
    var grid = $("contactLinks");
    clear(grid);
    t.contact.links.forEach(function (item) {
      var node;
      if (item.href) {
        node = el("a", "contact-card");
        node.href = item.href;
        if (item.href.indexOf("http") === 0) {
          node.target = "_blank";
          node.rel = "noopener noreferrer";
        }
      } else {
        node = el("div", "contact-card");
      }
      var top = el("span", "contact-top");
      var icon = el("span", "contact-icon");
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = CONTACT_ICONS[contactKind(item)] || "";
      top.appendChild(icon);
      top.appendChild(el("span", "label", item.label));
      node.appendChild(top);
      node.appendChild(el("span", "value", item.value));
      grid.appendChild(node);
    });
  }

  function renderStats(t) {
    var list = $("heroStats");
    clear(list);
    t.hero.stats.forEach(function (stat) {
      list.appendChild(el("li", null, stat));
    });
  }

  function render(lang) {
    var t = I18N[lang];
    if (!t) return;
    current = lang;

    document.documentElement.lang = lang;
    document.title = t.metaTitle;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.metaDescription);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t.metaTitle);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", t.metaDescription);

    setText("brandName", t.brandName);
    setText("heroStatus", t.hero.status);
    setText("heroEyebrow", t.hero.eyebrow);
    setText("heroTitle", t.hero.title);
    setText("heroLede", t.hero.lede);
    setText("ctaWork", t.hero.ctaWork);
    setText("ctaContact", t.hero.ctaContact);
    renderStats(t);

    setText("marketKicker", t.market.kicker);
    setText("marketTitle", t.market.title);
    setText("marketLede", t.market.lede);
    setText("sourcesLabel", t.market.sourcesLabel);
    renderMarket(t);

    setText("workKicker", t.work.kicker);
    setText("workTitle", t.work.title);
    setText("workLede", t.work.lede);
    setText("confidential", t.work.confidential);
    renderCases(t, lang);

    setText("stackKicker", t.stack.kicker);
    setText("stackTitle", t.stack.title);
    setText("stackLede", t.stack.lede);
    renderStack(t);

    setText("aboutKicker", t.about.kicker);
    setText("aboutTitle", t.about.title);
    setText("aboutBody", t.about.body);
    renderPrinciples(t);

    setText("contactKicker", t.contact.kicker);
    setText("contactTitle", t.contact.title);
    setText("contactLede", t.contact.lede);
    renderContact(t);
    var copyButton = $("copyEmail");
    if (copyButton) {
      if (copyButton._resetTimer) clearTimeout(copyButton._resetTimer);
      copyButton.textContent = t.contact.copyEmail;
      copyButton.classList.remove("is-copied");
    }
    setText("copyStatus", "");
    setText("downloadPdf", t.contact.pdf);
    setText("printPage", t.contact.print);

    setText("footerText", t.footer.text);
    setText("footerMeta", t.footer.meta);

    var nav = $("primaryNav");
    if (nav) {
      nav.setAttribute("aria-label", t.navLabel);
      var links = nav.querySelectorAll("a");
      var keys = ["work", "market", "stack", "about", "contact"];
      links.forEach(function (link, index) {
        if (keys[index]) link.textContent = t.nav[keys[index]];
      });
    }

    var langSwitch = $("langSwitch");
    if (langSwitch) langSwitch.setAttribute("aria-label", t.langLabel);

    var themeToggle = $("themeToggle");
    if (themeToggle) themeToggle.setAttribute("aria-label", t.themeToggle);

    var skip = document.querySelector(".skip-link");
    if (skip) skip.textContent = t.skip;

    var buttons = document.querySelectorAll(".lang-switch button");
    buttons.forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.documentElement.setAttribute("data-lang", lang);
    safeSet(STORAGE_KEY, lang);
    updateActiveNav();
  }

  function init() {
    initTheme();
    initReveal();
    var buttons = document.querySelectorAll(".lang-switch button");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var lang = button.getAttribute("data-lang");
        if (SUPPORTED.indexOf(lang) !== -1) render(lang);
      });
    });
    var copyButton = $("copyEmail");
    if (copyButton) {
      copyButton.addEventListener("click", function () {
        copyPlainText("carlosantolivdev@gmail.com", function () {
          copyButton.textContent = I18N[current].contact.copied;
          copyButton.classList.add("is-copied");
          setText("copyStatus", I18N[current].contact.copied);
          if (copyButton._resetTimer) clearTimeout(copyButton._resetTimer);
          copyButton._resetTimer = setTimeout(function () {
            copyButton.textContent = I18N[current].contact.copyEmail;
            copyButton.classList.remove("is-copied");
            setText("copyStatus", "");
          }, 2000);
        });
      });
    }
    var printButton = $("printPage");
    if (printButton) {
      printButton.addEventListener("click", function () {
        window.print();
      });
    }
    var casesEl = $("cases");
    if (casesEl) {
      casesEl.addEventListener("mousemove", function (event) {
        var card = event.target.closest ? event.target.closest(".case") : null;
        if (!card) return;
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
        card.style.setProperty("--my", (event.clientY - rect.top) + "px");
      });
    }
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        revealInView();
        updateActiveNav();
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      revealInView();
      updateActiveNav();
    });
    window.addEventListener("load", function () {
      revealInView();
      updateActiveNav();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(revealInView).catch(function () {});
    }
    render(detectLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
