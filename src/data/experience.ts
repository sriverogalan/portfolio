import type { Lang } from "../i18n/ui";

export type Experience = {
  company: string;
  role: string;
  /** e.g. "Jun 2024 - Oct 2025" */
  period: string;
  /** Still working there: shown as current and used as the employer in search data. */
  current?: boolean;
  /** One line of impact. */
  summary: string;
  detail?: string;
};

export function getMentoring(lang: Lang) {
  return lang === "es"
    ? "He mentorizado a unos cinco desarrolladores junior entre Air Europa, Límit y Next Digital."
    : "I’ve mentored around five junior developers across Air Europa, Límit and Next Digital.";
}

const en: Experience[] = [
  {
    company: "Next Digital",
    detail: "I upgraded dependencies and validated each Acciona Flights service with tests before the Google Cloud support deadline. At Würth, I co-designed the Spring Boot backend.",
    role: "Senior Software Engineer",
    period: "Oct 2025 - Present",
    current: true,
    summary:
      "Migrated existing Acciona Flights microservices to Java 21 in under two weeks.",
  },
  {
    company: "SolveWe (Freelance)",
    detail: "I also built a construction ERP used by four companies and an online store for a Mallorca fashion brand.",
    role: "Product Engineer",
    period: "2022 - Present",
    current: true,
    summary:
      "Built Bohemi40, a car rental platform handling around 1,000 bookings a year.",
  },
  {
    company: "Air Europa",
    role: "Senior Software Engineer",
    detail: "I reduced HR query time by tuning SQL and adding indexes. I built a shared Vue component library and led the move from Vue CLI to Vite to shorten the local development feedback loop.",
    period: "Jun 2024 - Oct 2025",
    summary:
      "Optimized the Oracle absence query and led the frontend rebuild of a 15-module ERP.",
  },
  {
    company: "Límit Technologies",
    role: "Software Engineer",
    period: "Mar 2023 - Jun 2024",
    summary:
      "Helped migrate an Oracle and PL/SQL ERP used by over 500 companies to Java and Spring Boot.",
    detail: "I helped build the internal framework that Límit teams used across their Spring Boot projects.",
  },
  {
    company: "ClickToTravel",
    role: "Frontend Developer",
    period: "Jun 2020 - Dec 2021",
    summary:
      "Built tools used by more than 10 hotel chains.",
  },
];

const es: Experience[] = [
  {
    company: "Next Digital",
    detail: "En Acciona Flights actualicé dependencias y validé cada servicio con pruebas antes del fin del soporte en Google Cloud. En Würth codiseñé el backend con Spring Boot.",
    role: "Ingeniero de software senior",
    period: "Oct 2025 - Presente",
    current: true,
    summary:
      "Migré microservicios de Acciona Flights a Java 21 en menos de dos semanas.",
  },
  {
    company: "SolveWe (Freelance)",
    detail: "También desarrollé un ERP de construcción que utilizan cuatro empresas y una tienda online para una marca de moda de Mallorca.",
    role: "Ingeniero de producto",
    period: "2022 - Presente",
    current: true,
    summary:
      "Desarrollé Bohemi40, una plataforma de alquiler de coches que gestiona unas 1.000 reservas al año.",
  },
  {
    company: "Air Europa",
    role: "Ingeniero de software senior",
    detail: "En RR. HH. reduje el tiempo de consulta ajustando el SQL y añadiendo índices. Creé una librería compartida de componentes Vue y lideré la migración de Vue CLI a Vite para agilizar el desarrollo local.",
    period: "Jun 2024 - Oct 2025",
    summary:
      "Optimicé la consulta de ausencias en Oracle y lideré la renovación del frontend de un ERP de 15 módulos.",
  },
  {
    company: "Límit Technologies",
    role: "Ingeniero de software",
    period: "Mar 2023 - Jun 2024",
    summary:
      "Participé en la migración a Java y Spring Boot de un ERP en Oracle y PL/SQL usado por más de 500 empresas.",
    detail: "Colaboré en el desarrollo del framework interno sobre Spring Boot que compartían los proyectos de Límit.",
  },
  {
    company: "ClickToTravel",
    role: "Desarrollador frontend",
    period: "Jun 2020 - Dic 2021",
    summary:
      "Creé herramientas que usan más de 10 cadenas hoteleras.",
  },
];

export function getExperience(lang: Lang = "en"): Experience[] {
  return lang === "es" ? es : en;
}
