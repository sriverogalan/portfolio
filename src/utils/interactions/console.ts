const SOURCE = "https://github.com/sriverogalan/portfolio";

const copy = {
  en: {
    hello: "Hi there. If you opened the console, we have that in common.",
    detail: "I care about the details, including the ones almost nobody sees. Like this one.",
    stack: "Built with Astro and TypeScript. Little JavaScript, and the page works without it.",
    source: "Source",
    hiring: "Hiring for a Java team? Write to me",
  },
  es: {
    hello: "Hola. Si has abierto la consola, ya tenemos algo en común.",
    detail: "Cuido los detalles, también los que casi nadie ve. Como este.",
    stack: "Hecho con Astro y TypeScript. Poco JavaScript, y la página funciona sin él.",
    source: "Código",
    hiring: "¿Buscas a alguien para tu equipo Java? Escríbeme",
  },
};

/** A short note for whoever opens DevTools, in the page language. */
export function greetConsole() {
  const lang = document.documentElement.lang === "es" ? "es" : "en";
  // The page passes these on <body> so the client bundle carries no site copy.
  const site = document.body.dataset as { ownerName?: string; ownerRole?: string; ownerEmail?: string };
  const text = copy[lang];
  const badge = "background:#f7f8f8;color:#08090a;font-weight:600;padding:2px 6px;border-radius:4px";
  const title = "font-weight:600";
  const body = "font-weight:normal";
  console.log(
    `%cSR%c ${site.ownerName} · ${site.ownerRole}%c\n\n` +
      `${text.hello}\n${text.detail}\n\n` +
      `${text.stack}\n${text.source}: ${SOURCE}\n\n` +
      `${text.hiring}: ${site.ownerEmail}`,
    badge,
    title,
    body,
  );
}
