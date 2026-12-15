export type SiteMeta = {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  url: string;
  description: string;
  ogImage: string;
  email: string;
  location: string;
  locale: string;
  about: string;
};

const en: SiteMeta = {
  name: "Sergi Rivero Galán",
  shortName: "Sergi Rivero",
  role: "Senior Backend Engineer",
  tagline: "I co-designed the backend for Würth’s PPE app, improved Oracle query performance at Air Europa and migrated Acciona Flights services to Java 21.",
  url: "https://sergirivero.dev",
  description:
    "Sergi Rivero, Senior Backend Engineer. I co-designed the backend for Würth’s PPE app and led the frontend rebuild of a 15-module ERP at Air Europa. Java and Spring Boot.",
  ogImage: "/og.png",
  email: "sriverogalan@gmail.com",
  location: "Mallorca, Spain",
  locale: "en",
  about: "I start by listening to the people who use the product. With the team, I agree on priorities, share responsibility and review what we learned after each release.",
};

const es: SiteMeta = {
  name: "Sergi Rivero Galán",
  shortName: "Sergi Rivero",
  role: "Senior Backend Engineer",
  tagline: "Codiseñé el backend de la app de EPIs de Würth, optimicé consultas en Oracle para Air Europa y migré servicios de Acciona Flights a Java 21.",
  url: "https://sergirivero.dev",
  description:
    "Sergi Rivero, Senior Backend Engineer. Codiseñé el backend de la app de EPIs de Würth y lideré la renovación del frontend de un ERP de 15 módulos en Air Europa. Java y Spring Boot.",
  ogImage: "/og.png",
  email: "sriverogalan@gmail.com",
  location: "Mallorca, España",
  locale: "es",
  about: "Primero escucho a quienes usan el producto. Con el equipo acuerdo prioridades, comparto responsabilidades y reviso qué podemos mejorar tras cada entrega.",
};

export function getSite(lang: string = "en"): SiteMeta {
  return lang === "es" ? es : en;
}
