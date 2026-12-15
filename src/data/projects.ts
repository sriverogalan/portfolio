export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectCaseStudy = {
  challenge: string;
  responsibility: string;
  problem: string;
  approach: string;
  outcome: string;
};

export type Project = {
  title: string;
  slug: string;
  /** One concise line shown on the card. */
  shortDescription: string;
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
  featured?: boolean;
};

type Copy = Pick<Project, "title" | "role" | "shortDescription" | "contribution" | "caseStudy" | "impact">;
type Entry = Omit<Project, keyof Copy> & { metric?: number; content: Record<"en" | "es", Copy> };

const projects: Entry[] = [
  {
    slug: "wurth-ppe",
    metric: 60,
    year: "2025",
    company: "Next Digital",
    technologies: [
      "Java 21",
      "Spring Boot",
      "DDD",
      "Hexagonal",
      "Vue",
      "Keycloak",
      "GitLab CI",
      "Atomic Design",
      "Capacitor"
    ],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/es/app/gesti%C3%B3n-de-epis/id6759715115"
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.wurth.gestionepis&hl=es_419"
      }
    ],
    image: "/assets/work/wurth.png",
    imageWidth: 1024,
    imageHeight: 827,
    featured: true,
    content: {
      en: {
        title: "Würth Gestión de EPIs",
        contribution: "I co-designed the Java 21 and Spring Boot backend for tracking PPE deliveries in real time.",
        shortDescription: "PPE management product built from zero to MVP, replacing a fully manual warehouse-to-field process.",
        caseStudy: {
          problem: "Moving PPE from warehouse to field was fully manual: paper, delays and no reliable delivery traceability.",
          approach: "We used DDD and hexagonal architecture to keep PPE delivery rules separate from integrations such as Excel bulk imports. In the Vue and Capacitor app, we used Atomic Design to organize reusable components across screens.",
          outcome: "Our analysis estimated a {value}% gain in operational efficiency.",
          responsibility: "I worked on digital signatures and Excel imports. We used Keycloak for identity management. A teammate and I built the CI/CD pipeline in GitLab CI.",
          challenge: "The same delivery rules had to apply to Excel imports and individual deliveries with digital signatures."
        },
        role: "Senior Software Engineer",
        impact: "+{value}% operational efficiency (estimate)"
      },
      es: {
        title: "Würth Gestión de EPIs",
        contribution: "Codiseñé el backend con Java 21 y Spring Boot para seguir las entregas de EPIs en tiempo real.",
        shortDescription: "Producto de gestión de EPIs de cero a MVP, sustituyendo un proceso manual de almacén a campo.",
        caseStudy: {
          problem: "El flujo de EPIs del almacén al campo era 100% manual: papel, retrasos y sin trazabilidad fiable de entregas.",
          approach: "Usamos DDD y arquitectura hexagonal para separar las reglas de entrega de EPIs de integraciones como la importación masiva desde Excel. En la app de Vue y Capacitor organizamos los componentes con Atomic Design para reutilizarlos entre pantallas.",
          outcome: "Nuestro análisis estimó una mejora del {value} % en la eficiencia operativa.",
          responsibility: "Trabajé en la firma digital y las importaciones de Excel. Usamos Keycloak para gestionar identidades. Un compañero y yo configuramos el proceso de CI/CD en GitLab CI.",
          challenge: "Las reglas de entrega debían aplicarse tanto a las importaciones de Excel como a las entregas individuales con firma digital."
        },
        role: "Ingeniero de software senior",
        impact: "+{value}% de eficiencia operativa (estimación)"
      }
    }
  },
  {
    slug: "bohemi40",
    metric: 80,
    year: "2023",
    company: "SolveWe",
    technologies: [
      "Java",
      "Spring Boot",
      "Vue",
      "MySQL",
      "Docker"
    ],
    links: [
      {
        label: "bohemi40rentacar.com",
        url: "https://www.bohemi40rentacar.com"
      }
    ],
    image: "/assets/work/bohemi40.png",
    imageWidth: 1024,
    imageHeight: 556,
    featured: true,
    content: {
      en: {
        title: "Bohemi40",
        shortDescription: "Booking and fleet management platform for a car rental company.",
        caseStudy: {
          problem: "Bookings and fleet ops lived in fragmented tools, which meant slow responses and lost demand in peak season.",
          approach: "I connected the Vue interface to a Spring Boot backend and used MySQL for booking and fleet data.",
          outcome: "{value}% more new customers in the 12 months after launch.",
          responsibility: "I brought bookings and vehicle availability into one application and packaged it with Docker.",
          challenge: "During peak season, staff needed to check the fleet while responding to booking requests."
        },
        role: "Product & Software Engineer",
        impact: "+{value}% new customers in the 12 months after launch",
        contribution: "I built a booking and fleet management platform with Spring Boot and Vue."
      },
      es: {
        title: "Bohemi40",
        shortDescription: "Plataforma de reservas y gestión de flota para una empresa de alquiler de coches.",
        caseStudy: {
          problem: "Reservas y flota vivían en herramientas fragmentadas, con respuestas lentas y demanda perdida en temporada alta.",
          approach: "Conecté la interfaz Vue con el backend Spring Boot y usé MySQL para guardar los datos de reservas y flota.",
          outcome: "{value}% más clientes nuevos en los 12 meses posteriores al lanzamiento.",
          responsibility: "Unifiqué las reservas y la disponibilidad de vehículos en una aplicación que empaqueté con Docker.",
          challenge: "En temporada alta, el equipo necesitaba consultar la flota mientras atendía solicitudes de reserva."
        },
        role: "Ingeniero de producto",
        impact: "+{value}% de clientes nuevos en los 12 meses posteriores al lanzamiento",
        contribution: "Desarrollé una plataforma de reservas y gestión de flota con Spring Boot y Vue."
      }
    }
  },
  {
    slug: "better-screenshoot",
    year: "2026",
    technologies: [
      "Tauri 2",
      "Vue 3",
      "Rust",
      "TypeScript",
      "GitHub Actions",
      "SQLite"
    ],
    links: [
      {
        label: "CI/CD",
        url: "https://github.com/sriverogalan/better-screenshoot/blob/main/.github/workflows/release.yml"
      },
      {
        label: "GitHub",
        url: "https://github.com/sriverogalan/better-screenshoot"
      },
      {
        label: "Raycast",
        url: "https://www.raycast.com/sriverogalan/better-screenshoot"
      }
    ],
    image: "/assets/work/better-screenshoot-crop.png",
    imageWidth: 1000,
    imageHeight: 500,
    featured: true,
    content: {
      en: {
        title: "Better Screenshoot",
        shortDescription: "I built a macOS app to capture, annotate and share screenshots.",
        caseStudy: {
          problem: "macOS capture tools either feel dated or lock basics like annotate, history and remappable shortcuts behind a subscription.",
          approach: "Built a menu-bar app with Tauri 2 and Vue, a Rust capture core, SQLite history and open distribution via Homebrew and Raycast.",
          outcome: "A shipped indie product you can install today. Capture, annotate and share without leaving the flow.",
          responsibility: "I built the Rust capture engine and editor and automated releases with GitHub Actions. Each release checks the version, publishes the macOS app and triggers the Homebrew tap update.",
          challenge: "I wanted to annotate a capture immediately and retrieve it later without switching apps."
        },
        role: "Creator",
        impact: "Shipped on Homebrew & Raycast",
        contribution: "I built a macOS app to capture, annotate and share screenshots."
      },
      es: {
        title: "Better Screenshoot",
        shortDescription: "Creé una app para capturar, anotar y compartir imágenes en macOS.",
        caseStudy: {
          problem: "Las herramientas de captura en macOS o se sienten anticuadas o bloquean lo básico (anotar, historial y atajos) detrás de una suscripción.",
          approach: "App de barra de menú con Tauri 2 y Vue, núcleo de captura en Rust, historial en SQLite y distribución abierta por Homebrew y Raycast.",
          outcome: "Un producto indie instalable hoy. Captura, anota y comparte sin romper el flujo.",
          responsibility: "Desarrollé el motor de captura en Rust y el editor. Automaticé la publicación con GitHub Actions. En cada entrega, el flujo valida la versión, publica la app de macOS y lanza la actualización del tap de Homebrew.",
          challenge: "Quería anotar una captura al instante y recuperarla después sin cambiar de aplicación."
        },
        role: "Creador",
        impact: "Publicado en Homebrew y Raycast",
        contribution: "Creé una app para capturar, anotar y compartir imágenes en macOS."
      }
    }
  },
  {
    slug: "ai-voice-agent",
    year: "2025",
    company: "SolveWe",
    technologies: [
      "Spring Boot",
      "Twilio",
      "LLM API",
      "REST"
    ],
    featured: false,
    content: {
      en: {
        title: "AI Voice Agent",
        shortDescription: "Inbound call automation with an LLM-powered voicebot. Currently in development.",
        role: "Product & Software Engineer",
        impact: "In development"
      },
      es: {
        title: "AI Voice Agent",
        shortDescription: "Automatización de llamadas entrantes con un bot de voz impulsado por LLMs. Actualmente en desarrollo.",
        role: "Ingeniero de producto",
        impact: "En desarrollo"
      }
    }
  },
  {
    slug: "construction-erp",
    metric: 4,
    year: "2024",
    company: "SolveWe",
    technologies: [
      "Spring Boot",
      "JWT",
      "MySQL",
      "CI/CD"
    ],
    featured: false,
    content: {
      en: {
        title: "Construction ERP",
        shortDescription: "Back-office digitization now used by {value} active business clients.",
        role: "Product & Software Engineer",
        impact: "{value} active business clients"
      },
      es: {
        title: "ERP de Construcción",
        shortDescription: "Digitalización de back-office en uso por {value} clientes empresariales activos.",
        role: "Ingeniero de producto",
        impact: "{value} clientes empresariales"
      }
    }
  },
  {
    slug: "blanca-brand",
    year: "2023",
    company: "SolveWe",
    technologies: [
      "Spring Boot",
      "JWT",
      "REST API",
      "CI/CD"
    ],
    featured: false,
    content: {
      en: {
        title: "Blanca Brand Mallorca",
        shortDescription: "Custom e-commerce for a Mallorca fashion brand, designed and launched end to end.",
        role: "Product & Software Engineer",
        impact: "Sales within days of launch"
      },
      es: {
        title: "Blanca Brand Mallorca",
        shortDescription: "E-commerce a medida para una marca de moda mallorquina, diseñado y lanzado de principio a fin.",
        role: "Ingeniero de producto",
        impact: "Ventas a los pocos días del lanzamiento"
      }
    }
  }
];

export function getProjects(lang = "en") {
  const list = projects.map(({ content, metric, ...shared }) => {
    const copy = content[lang === "es" ? "es" : "en"];
    const format = (text: string) => metric === undefined ? text : text.replace("{value}", String(metric));
    const study = copy.caseStudy;
    return {
      ...shared,
      ...copy,
      shortDescription: format(copy.shortDescription),
      impact: copy.impact && format(copy.impact),
      caseStudy: study && { ...study, outcome: format(study.outcome) },
    };
  });
  return {
    featuredProjects: list.filter((project) => project.featured),
    otherProjects: list.filter((project) => !project.featured),
  };
}
