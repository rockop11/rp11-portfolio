import type { Dictionary } from "./en";

export const es: Dictionary = {
  meta: {
    title: "Rodrigo Ponce | Desarrollador Frontend",
    description:
      "Desarrollador Frontend con más de 5 años de experiencia construyendo aplicaciones web con React, TypeScript y Next.js.",
    ogImageAlt: "Rodrigo Ponce — Desarrollador Frontend. React, TypeScript, Next.js.",
    ogLocale: "es_AR",
  },

  months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],

  nav: {
    experience: "Experiencia",
    projects: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    home: "Ir al inicio",
    mainNavigation: "Navegación principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
  },

  hero: {
    availability: "Disponible para nuevas oportunidades",
    role: "Desarrollador Frontend",
    description:
      "Más de 5 años construyendo aplicaciones web con React, TypeScript y Next.js en productos de seguros, gestión documental y SaaS con IA. Convierto diseños de Figma en interfaces pixel-perfect y mantenibles.",
    cta: "Ver mis proyectos",
  },

  common: {
    techStack: "Tecnologías",
    liveDemo: "Ver demo",
    source: "Código",
  },

  experience: {
    label: "Experiencia",
    title: "Dónde trabajé",
    description:
      "Construyendo productos de punta a punta, con foco en performance, accesibilidad y una arquitectura de UI mantenible.",
    items: {
      absti: {
        role: "Desarrollador Frontend",
        location: "Buenos Aires",
        highlights: [
          "Desarrollé dos aplicaciones en Next.js 16, React 19 y TypeScript para una plataforma white-label de seguros: un micrositio público con temas dinámicos por productor y un configurador privado para gestionar marca, productos y links.",
          "Entregué 4 pantallas reutilizando la librería de componentes corporativa y SDKs compartidos, integrando APIs de BFF y microservicios mediante contratos definidos antes de la implementación.",
          "Trabajé con un flujo spec-driven usando Claude Code a lo largo del ciclo de especificación, tests e implementación.",
        ],
      },
      tsoft: {
        role: "Desarrollador Frontend",
        location: "Buenos Aires",
        highlights: [
          "Único desarrollador frontend en un equipo de tres (frontend, backend y DevOps) en un microfrontend de gestión documental con control de roles, integrado al portal de una empresa de energía y usado por entre 20 y 30 usuarios.",
          "Diseñé en Figma y desarrollé entre 10 y 12 pantallas con Material UI, traduciendo los requerimientos del cliente en interfaces y estableciendo patrones reutilizables.",
          "Implementé flujos complejos de gestión documental con permisos para 5 roles de usuario, además de la autenticación con AWS Cognito.",
        ],
      },
      niucore: {
        role: "Desarrollador Frontend (Medio tiempo)",
        location: "Remoto · Colombia",
        highlights: [
          "Implementé el rediseño pixel-perfect en Figma de unas 15 pantallas de una plataforma SaaS B2B con chat de documentos con IA.",
          "Mejoré el scroll del chat con Intersection Observer para cargar mensajes previos y nuevos, soportando historiales de unos 200 mensajes con archivos Markdown y Excel.",
          "Colaboré en la integración de proveedores de documentos en la nube de terceros y revisé pull requests.",
          "Desarrollé en WordPress las pantallas de FAQ y de Términos y Privacidad del sitio institucional.",
        ],
      },
      casaDeMoneda: {
        role: "Team Lead Frontend",
        location: "Buenos Aires",
        highlights: [
          "Lideré el frontend de una aplicación de encuestas de 80 preguntas para el Ministerio de las Mujeres, Géneros y Diversidad, entregada en menos de 3 meses sobre Strapi: coordiné a dos desarrolladores, realicé code reviews, definí la arquitectura y brindé mentoría al equipo.",
          "Desarrollé el frontend de una herramienta interna que sellaba documentos sobre la Blockchain Federal Argentina, para poder comprobar rápidamente su autenticidad.",
          "Colaboré en el backend con Node.js y Express en un botón de pago para municipalidades y en una billetera virtual white-label.",
        ],
      },
      digitalHouse: {
        role: "Profesor adjunto",
        location: "Buenos Aires",
        highlights: [
          "Dicté el curso Full Stack Web Developer a 4 comisiones de más de 50 alumnos cada una — más de 200 en total.",
          "Corregí los proyectos de los alumnos y brindé devoluciones y mentoría individuales.",
        ],
      },
      ihsa: {
        role: "Desarrollador Frontend",
        location: "Buenos Aires",
        highlights: [
          "Desarrollé componentes reutilizables para una plataforma SaaS del sector salud, implementando interfaces pixel-perfect a partir de diseños de Figma dentro de un equipo Scrum.",
          "Maqueté en HTML los templates de los mails transaccionales que recibían los usuarios en su casilla de correo.",
        ],
      },
    },
  },

  projects: {
    label: "Proyectos",
    title: "Proyectos destacados",
    description:
      "Proyectos personales que desarrollé de punta a punta — desde una librería open source en npm hasta aplicaciones full stack en producción.",
    featured: {
      badge: "Destacado · paquete npm",
      description:
        "Un generador de IDs liviano y completamente tipado para JavaScript y TypeScript, publicado en npm. Una API mínima para cualquier identificador que necesites: IDs de usuario, etiquetas de producto, números de orden.",
      highlights: [
        "UUID v4 generados con la Web Crypto API nativa",
        "Nano IDs compactos y aptos para URLs, con tamaño configurable",
        "IDs personalizados con prefijo, sufijo y longitud",
        "Testeado con Vitest, con linter y conventional commits validados con Husky",
      ],
      npmCta: "Ver en npm",
    },
    items: {
      comandaDigital: {
        description:
          "Una plataforma multi-tenant de menús QR para restaurantes. Cada restaurante tiene su propio menú público bajo un slug único, que gestiona desde un panel privado.",
        highlights: [
          "Acceso por roles: un superadmin define qué restaurantes son visibles y cada dueño gestiona su propio menú.",
          "CRUD completo de productos, con un toggle de un clic para marcar falta de stock.",
          "Autenticación con Auth.js, datos en PostgreSQL con Prisma e imágenes en Vercel Blob.",
        ],
      },
      netflixClone: {
        description:
          "Un clon de la interfaz de una plataforma de streaming hecho con Next.js, que consume datos reales de películas de la API de TMDB, con login y lista de favoritas por usuario.",
        highlights: [
          "Populares, mejor puntuadas y búsqueda desde la API de TMDB, con página de detalle por película.",
          "Autenticación con Auth0; la lista de favoritas de cada usuario se guarda en Cloud Firestore.",
          "Estado global con React Context y estilos con CSS Modules.",
        ],
      },
    },
    challenges: {
      title: "Challenges pixel-perfect",
      description:
        "Diseños de Frontend Mentor reconstruidos para coincidir con los archivos originales de Figma, detalle por detalle y en todos los breakpoints.",
      items: {
        loopstudios: { description: "Landing page responsive de varias secciones." },
        productPreview: { description: "Tarjeta responsive con imágenes según el dispositivo." },
        rating: { description: "Componente de calificación con estado y pantalla de agradecimiento." },
      },
    },
  },

  about: {
    label: "Sobre mí",
    title: "Un poco sobre mí",
    photoAlt: "Retrato de Rodrigo Ponce",
    location: "Buenos Aires, AR · GMT-3",
    paragraphs: [
      "Soy desarrollador frontend de Buenos Aires, con más de 5 años de experiencia construyendo aplicaciones web con React, TypeScript y Next.js — en productos de seguros, gestión documental, salud y SaaS con IA.",
      "Mi fuerte es convertir diseños de Figma en interfaces pixel-perfect y mantenibles. Vengo del mundo full stack (Node.js), lo que me permite trabajar muy cerca de los equipos de backend y pensar en el producto completo.",
      "Lideré un equipo frontend pequeño, fui mentor de otros desarrolladores y enseñé a más de 200 alumnos en Digital House. Hoy uso Claude Code todos los días en un flujo spec-driven: desde la especificación y los tests hasta la implementación.",
    ],
    facts: [
      { value: "5+", label: "Años construyendo para la web" },
      { value: "200+", label: "Alumnos formados" },
      { value: "6", label: "Empresas en las que trabajé" },
    ],
    skillGroups: [
      { title: "Core", items: ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS"] },
      { title: "UI y estado", items: ["Tailwind CSS", "Material UI", "Redux Toolkit", "Figma"] },
      { title: "Backend y datos", items: ["Node.js", "Express", "REST APIs", "Strapi", "PostgreSQL", "AWS"] },
      { title: "Flujo de trabajo", items: ["Git", "Jest", "Vite", "Scrum", "Claude Code"] },
      { title: "Idiomas", items: ["Español (nativo)", "Inglés (B2)"] },
    ],
  },

  contact: {
    label: "Contacto",
    title: "Construyamos algo",
    titleAccent: "juntos.",
    description:
      "Actualmente estoy abierto a nuevas posiciones frontend. Si tenés una oportunidad o simplemente querés saludar, escribime.",
    cta: "Escribime",
    resume: "CV",
    resumeHref: "/cv-rodrigo-ponce-es.pdf",
  },

  footer: {
    builtWith: "Hecho con Next.js y Tailwind CSS",
    backToTop: "Volver arriba",
  },

  notFound: {
    title: "Página no encontrada",
    cta: "Volver al inicio",
  },
};
