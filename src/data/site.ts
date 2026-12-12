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
  about: string[];
  heroText: string;
};

const en: SiteMeta = {
  name: "Sergi Rivero Galán",
  shortName: "Sergi Rivero",
  role: "Senior Software Engineer",
  tagline: "I solve what's costing you money and ship it to production.",
  url: "https://sergirivero.dev",
  description:
    "Sergi Rivero, Senior Software Engineer. I solve what's costing you money and ship it to production. Java and Spring Boot, from the bottleneck to production.",
  ogImage: "/og.png",
  email: "sriverogalan@gmail.com",
  location: "Mallorca, Spain",
  locale: "en",
  about: [
    "I start from what the problem costs the business: a manual process, a launch that would take six months, demand lost in peak season. I design the smallest system that removes it and put it in front of real users.",
    "AI speeds up analysis, implementation and iteration. Architecture, performance and delivery stay mine. The same on client work and on my own products, like Better Screenshoot.",
  ],
  heroText:
    "Java and Spring Boot, from the bottleneck to production. AI shortens the build. The decisions stay mine.",
};

const es: SiteMeta = {
  name: "Sergi Rivero Galán",
  shortName: "Sergi Rivero",
  role: "Senior Software Engineer",
  tagline: "Resuelvo lo que te cuesta dinero y lo dejo en producción.",
  url: "https://sergirivero.dev",
  description:
    "Sergi Rivero, Senior Software Engineer. Resuelvo lo que te cuesta dinero y lo dejo en producción. Java y Spring Boot, del cuello de botella a producción.",
  ogImage: "/og.png",
  email: "sriverogalan@gmail.com",
  location: "Mallorca, España",
  locale: "es",
  about: [
    "Empiezo por lo que el problema le cuesta al negocio: un proceso manual, un lanzamiento que se iría a seis meses, demanda que se pierde en temporada. Diseño lo mínimo que lo quite y lo pongo delante de usuarios reales.",
    "La IA acelera el análisis, la implementación y la iteración. La arquitectura, el rendimiento y la entrega siguen siendo míos. Igual en cliente que en producto propio, como Better Screenshoot.",
  ],
  heroText:
    "Java y Spring Boot, del cuello de botella a producción. La IA acorta el trabajo. Las decisiones siguen siendo mías.",
};

export function getSite(lang: string = "en"): SiteMeta {
  return lang === "es" ? es : en;
}
