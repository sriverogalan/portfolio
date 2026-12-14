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
  role: "Senior Software Engineer",
  tagline: "I enjoy working in teams, leading initiatives and contributing from backend to frontend.",
  url: "https://sergirivero.dev",
  description:
    "Sergi Rivero, Senior Software Engineer. I enjoy working in teams, leading initiatives and contributing from backend to frontend. Java and Spring Boot.",
  ogImage: "/og.png",
  email: "sriverogalan@gmail.com",
  location: "Mallorca, Spain",
  locale: "en",
  about: "I like getting to know how a team works and sharing what I learn along the way.",
};

const es: SiteMeta = {
  name: "Sergi Rivero Galán",
  shortName: "Sergi Rivero",
  role: "Senior Software Engineer",
  tagline: "Me gusta trabajar en equipo, liderar iniciativas y aportar desde el backend hasta la interfaz.",
  url: "https://sergirivero.dev",
  description:
    "Sergi Rivero, Senior Software Engineer. Me gusta trabajar en equipo, liderar iniciativas y aportar desde el backend hasta la interfaz. Java y Spring Boot.",
  ogImage: "/og.png",
  email: "sriverogalan@gmail.com",
  location: "Mallorca, España",
  locale: "es",
  about: "Me gusta entender cómo trabaja cada equipo y compartir lo que aprendo por el camino.",
};

export function getSite(lang: string = "en"): SiteMeta {
  return lang === "es" ? es : en;
}
