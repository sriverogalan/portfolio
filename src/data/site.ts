export type SiteMeta = {
  name: string;
  shortName: string;
  role: string;
  /** <title> for search results: name, role and core stack. */
  title: string;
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
  title: "Sergi Rivero | Senior Backend Engineer, Java & Spring Boot",
  tagline: "I co-designed the backend for Würth’s PPE app, improved Oracle query performance at Air Europa and migrated Acciona Flights services to Java 21.",
  url: "https://sergirivero.dev",
  description:
    "Senior Backend Engineer (Java, Spring Boot) in Mallorca. I co-designed the backend for Würth’s PPE app and led the frontend rebuild of Air Europa’s ERP.",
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
  title: "Sergi Rivero | Senior Backend Engineer, Java y Spring Boot",
  tagline: "Codiseñé el backend de la app de EPIs de Würth, optimicé consultas en Oracle para Air Europa y migré servicios de Acciona Flights a Java 21.",
  url: "https://sergirivero.dev",
  description:
    "Senior Backend Engineer (Java, Spring Boot) en Mallorca. Codiseñé el backend de la app de EPIs de Würth y lideré el nuevo frontend del ERP de Air Europa.",
  ogImage: "/og-es.png",
  email: "sriverogalan@gmail.com",
  location: "Mallorca, España",
  locale: "es",
  about: "Primero escucho a quienes usan el producto. Con el equipo acuerdo prioridades, comparto responsabilidades y reviso qué podemos mejorar tras cada entrega.",
};

export function getSite(lang: string = "en"): SiteMeta {
  return lang === "es" ? es : en;
}
