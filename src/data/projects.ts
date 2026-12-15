export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectCaseStudy = {
  problem: string;
  approach: string;
  outcome: string;
};

export type Project = {
  title: string;
  slug: string;
  /** One concise line shown on the card. */
  shortDescription: string;
  /** Optional longer detail. */
  description?: string;
  contribution?: string;
  /** Mini case study beats for featured work. */
  caseStudy?: ProjectCaseStudy;
  role: string;
  year?: string;
  company?: string;
  technologies: string[];
  /** Headline outcome, e.g. "+80% new customers". */
  impact?: string;
  links?: ProjectLink[];
  /** Image path under /public, e.g. /assets/work/wurth.png */
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** How the card renders its visual. */
  visual: "screenshot" | "abstract" | "icon";
  featured?: boolean;
};

const en: Project[] = [
  {
    title: "Würth Gestión de EPIs",
    contribution: "I co-designed the Java backend for an app that tracks PPE deliveries.",
    slug: "wurth-ppe",
    shortDescription:
      "PPE management product built from zero to MVP, replacing a fully manual warehouse-to-field process.",
    description:
      "Co-designed the Java and Spring Boot backend with DDD and Hexagonal Architecture, plus a Vue and Capacitor mobile app on a reusable Atomic Design system. Added digital signatures, real-time delivery traceability and Excel bulk imports.",
    caseStudy: {
      problem:
        "Moving PPE from warehouse to field was fully manual: paper, delays and no reliable delivery traceability.",
      approach:
        "We used DDD and hexagonal architecture to keep PPE delivery rules separate from integrations such as Excel bulk imports. The Vue and Capacitor app added digital signatures and live delivery tracking.",
      outcome: "Our analysis estimated a 60% gain in operational efficiency.",
    },
    role: "Senior Software Engineer",
    year: "2025",
    company: "Next Digital",
    technologies: ["Java 21", "Spring Boot", "DDD", "Vue", "Capacitor"],
    impact: "+60% operational efficiency (estimate)",
    links: [
      { label: "App Store", url: "https://apps.apple.com/es/app/gesti%C3%B3n-de-epis/id6759715115" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.wurth.gestionepis&hl=es_419" },
    ],
    image: "/assets/work/wurth.png",
    imageWidth: 1024,
    imageHeight: 827,
    visual: "screenshot",
    featured: true,
  },
  {
    title: "Bohemi40",
    slug: "bohemi40",
    shortDescription: "Booking and fleet management platform for a car rental company.",
    caseStudy: {
      problem:
        "Bookings and fleet ops lived in fragmented tools, which meant slow responses and lost demand in peak season.",
      approach:
        "Shipped a Spring Boot and Vue booking platform with fleet visibility, Dockerized delivery and a flow operators could trust.",
      outcome: "80% more new customers in the 12 months after launch.",
    },
    role: "Product & Software Engineer",
    year: "2023",
    company: "SolveWe",
    technologies: ["Java", "Spring Boot", "Vue", "MySQL", "Docker"],
    impact: "+80% new customers in the 12 months after launch",
    links: [{ label: "bohemi40rentacar.com", url: "https://www.bohemi40rentacar.com" }],
    image: "/assets/work/bohemi40.png",
    imageWidth: 1024,
    imageHeight: 556,
    visual: "screenshot",
    featured: true,
  },
  {
    title: "Better Screenshoot",
    slug: "better-screenshoot",
    shortDescription:
      "I built a macOS app to capture, annotate and share screenshots.",
    description:
      "Indie product built end to end with Tauri 2 and a Rust capture engine. Lives in the menu bar, annotates on capture, and ships via Homebrew plus a Raycast extension.",
    caseStudy: {
      problem:
        "macOS capture tools either feel dated or lock basics like annotate, history and remappable shortcuts behind a subscription.",
      approach:
        "Built a menu-bar app with Tauri 2 and Vue, a Rust capture core, SQLite history and open distribution via Homebrew and Raycast.",
      outcome:
        "A shipped indie product you can install today. Capture, annotate and share without leaving the flow.",
    },
    role: "Creator",
    year: "2026",
    technologies: ["Tauri 2", "Vue 3", "Rust", "TypeScript", "SQLite"],
    impact: "Shipped on Homebrew & Raycast",
    links: [
      { label: "GitHub", url: "https://github.com/sriverogalan/better-screenshoot" },
      { label: "Raycast", url: "https://www.raycast.com/sriverogalan/better-screenshoot" },
    ],
    image: "/assets/work/better-screenshoot-crop.png",
    imageWidth: 1000,
    imageHeight: 500,
    visual: "screenshot",
    featured: true,
  },
  {
    title: "AI Voice Agent",
    slug: "ai-voice-agent",
    shortDescription: "Inbound call automation with an LLM-powered voicebot. Currently in development.",
    role: "Product & Software Engineer",
    year: "2025",
    company: "SolveWe",
    technologies: ["Spring Boot", "Twilio", "LLM API", "REST"],
    impact: "In development",
    visual: "abstract",
    featured: false,
  },
  {
    title: "Construction ERP",
    slug: "construction-erp",
    shortDescription: "Back-office digitization now used by 4 active business clients.",
    role: "Product & Software Engineer",
    year: "2024",
    company: "SolveWe",
    technologies: ["Spring Boot", "JWT", "MySQL", "CI/CD"],
    impact: "4 active business clients",
    visual: "abstract",
    featured: false,
  },
  {
    title: "Blanca Brand Mallorca",
    slug: "blanca-brand",
    shortDescription: "Custom e-commerce for a Mallorca fashion brand, designed and launched end to end.",
    role: "Product & Software Engineer",
    year: "2023",
    company: "SolveWe",
    technologies: ["Spring Boot", "JWT", "REST API", "CI/CD"],
    impact: "Sales within days of launch",
    visual: "abstract",
    featured: false,
  },
];

const es: Project[] = [
  {
    title: "Würth Gestión de EPIs",
    contribution: "Codiseñé en Java el backend de la app que registra las entregas de EPIs.",
    slug: "wurth-ppe",
    shortDescription:
      "Producto de gestión de EPIs de cero a MVP, sustituyendo un proceso manual de almacén a campo.",
    description:
      "Codiseñé el backend en Java y Spring Boot con DDD y Arquitectura Hexagonal, más una app móvil en Vue y Capacitor sobre un sistema Atomic Design. Añadí firmas digitales, trazabilidad en tiempo real e importaciones masivas en Excel.",
    caseStudy: {
      problem:
        "El flujo de EPIs del almacén al campo era 100% manual: papel, retrasos y sin trazabilidad fiable de entregas.",
      approach:
        "Usamos DDD y arquitectura hexagonal para separar las reglas de entrega de EPIs de integraciones como la importación masiva desde Excel. La app móvil en Vue y Capacitor incorporó firma digital y trazabilidad de entregas en tiempo real.",
      outcome:
        "Nuestro análisis estimó una mejora del 60 % en la eficiencia operativa.",
    },
    role: "Ingeniero de software senior",
    year: "2025",
    company: "Next Digital",
    technologies: ["Java 21", "Spring Boot", "DDD", "Vue", "Capacitor"],
    impact: "+60% de eficiencia operativa (estimación)",
    links: [
      { label: "App Store", url: "https://apps.apple.com/es/app/gesti%C3%B3n-de-epis/id6759715115" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.wurth.gestionepis&hl=es_419" },
    ],
    image: "/assets/work/wurth.png",
    imageWidth: 1024,
    imageHeight: 827,
    visual: "screenshot",
    featured: true,
  },
  {
    title: "Bohemi40",
    slug: "bohemi40",
    shortDescription:
      "Plataforma de reservas y gestión de flota para una empresa de alquiler de coches.",
    caseStudy: {
      problem:
        "Reservas y flota vivían en herramientas fragmentadas, con respuestas lentas y demanda perdida en temporada alta.",
      approach:
        "Plataforma Spring Boot y Vue con visibilidad de flota, entrega con Docker y un flujo en el que los operadores podían confiar.",
      outcome: "80% más clientes nuevos en los 12 meses posteriores al lanzamiento.",
    },
    role: "Ingeniero de producto",
    year: "2023",
    company: "SolveWe",
    technologies: ["Java", "Spring Boot", "Vue", "MySQL", "Docker"],
    impact: "+80% de clientes nuevos en los 12 meses posteriores al lanzamiento",
    links: [{ label: "bohemi40rentacar.com", url: "https://www.bohemi40rentacar.com" }],
    image: "/assets/work/bohemi40.png",
    imageWidth: 1024,
    imageHeight: 556,
    visual: "screenshot",
    featured: true,
  },
  {
    title: "Better Screenshoot",
    slug: "better-screenshoot",
    shortDescription:
      "Creé una app para capturar, anotar y compartir imágenes en macOS.",
    description:
      "Producto indie construido de principio a fin con Tauri 2 y un motor de captura en Rust. Vive en la barra de menú, anota al capturar y se distribuye por Homebrew y una extensión de Raycast.",
    caseStudy: {
      problem:
        "Las herramientas de captura en macOS o se sienten anticuadas o bloquean lo básico (anotar, historial y atajos) detrás de una suscripción.",
      approach:
        "App de barra de menú con Tauri 2 y Vue, núcleo de captura en Rust, historial en SQLite y distribución abierta por Homebrew y Raycast.",
      outcome:
        "Un producto indie instalable hoy. Captura, anota y comparte sin romper el flujo.",
    },
    role: "Creador",
    year: "2026",
    technologies: ["Tauri 2", "Vue 3", "Rust", "TypeScript", "SQLite"],
    impact: "Publicado en Homebrew y Raycast",
    links: [
      { label: "GitHub", url: "https://github.com/sriverogalan/better-screenshoot" },
      { label: "Raycast", url: "https://www.raycast.com/sriverogalan/better-screenshoot" },
    ],
    image: "/assets/work/better-screenshoot-crop.png",
    imageWidth: 1000,
    imageHeight: 500,
    visual: "screenshot",
    featured: true,
  },
  {
    title: "AI Voice Agent",
    slug: "ai-voice-agent",
    shortDescription:
      "Automatización de llamadas entrantes con un bot de voz impulsado por LLMs. Actualmente en desarrollo.",
    role: "Ingeniero de producto",
    year: "2025",
    company: "SolveWe",
    technologies: ["Spring Boot", "Twilio", "LLM API", "REST"],
    impact: "En desarrollo",
    visual: "abstract",
    featured: false,
  },
  {
    title: "ERP de Construcción",
    slug: "construction-erp",
    shortDescription: "Digitalización de back-office en uso por 4 clientes empresariales activos.",
    role: "Ingeniero de producto",
    year: "2024",
    company: "SolveWe",
    technologies: ["Spring Boot", "JWT", "MySQL", "CI/CD"],
    impact: "4 clientes empresariales",
    visual: "abstract",
    featured: false,
  },
  {
    title: "Blanca Brand Mallorca",
    slug: "blanca-brand",
    shortDescription:
      "E-commerce a medida para una marca de moda mallorquina, diseñado y lanzado de principio a fin.",
    role: "Ingeniero de producto",
    year: "2023",
    company: "SolveWe",
    technologies: ["Spring Boot", "JWT", "REST API", "CI/CD"],
    impact: "Ventas a los pocos días del lanzamiento",
    visual: "abstract",
    featured: false,
  },
];

export function getProjects(lang: string = "en") {
  const list = lang === "es" ? es : en;
  return {
    featuredProjects: list.filter((project) => project.featured),
    otherProjects: list.filter((project) => !project.featured),
  };
}

/** Path of a project's own page. Only featured projects have one. */
export function projectPath(slug: string, lang: string = "en") {
  return lang === "es" ? `/es/proyectos/${slug}/` : `/work/${slug}/`;
}
