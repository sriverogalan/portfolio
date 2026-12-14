export type Experience = {
  company: string;
  role: string;
  /** e.g. "Jun 2024 - Oct 2025" */
  period: string;
  /** One line of impact. */
  summary: string;
};

const en: Experience[] = [
  {
    company: "Next Digital",
    role: "Senior Software Engineer",
    period: "Oct 2025 - Present",
    summary:
      "Migrated Acciona Flights to Java 21 in under two weeks.",
  },
  {
    company: "SolveWe (Freelance)",
    role: "Product Engineer",
    period: "2022 - Present",
    summary:
      "Built and shipped booking, ERP and e-commerce products.",
  },
  {
    company: "Air Europa",
    role: "Senior Software Engineer",
    period: "Jun 2024 - Oct 2025",
    summary:
      "Led the frontend rebuild of a 15-module ERP and shipped a shared component library.",
  },
  {
    company: "Límit Technologies",
    role: "Software Engineer",
    period: "Mar 2023 - Jun 2024",
    summary:
      "Migrated a legacy ERP to React and Spring Boot.",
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
    role: "Ingeniero de software senior",
    period: "Oct 2025 - Presente",
    summary:
      "Migré Acciona Flights a Java 21 en menos de dos semanas.",
  },
  {
    company: "SolveWe (Freelance)",
    role: "Ingeniero de producto",
    period: "2022 - Presente",
    summary:
      "Lancé productos de reservas, ERP y comercio electrónico.",
  },
  {
    company: "Air Europa",
    role: "Ingeniero de software senior",
    period: "Jun 2024 - Oct 2025",
    summary:
      "Lideré la renovación del frontend de un ERP de 15 módulos y lancé una librería compartida.",
  },
  {
    company: "Límit Technologies",
    role: "Ingeniero de software",
    period: "Mar 2023 - Jun 2024",
    summary:
      "Migré un ERP antiguo a React y Spring Boot.",
  },
  {
    company: "ClickToTravel",
    role: "Desarrollador frontend",
    period: "Jun 2020 - Dic 2021",
    summary:
      "Creé herramientas que usan más de 10 cadenas hoteleras.",
  },
];

export function getExperience(lang: string = "en"): Experience[] {
  return lang === "es" ? es : en;
}
