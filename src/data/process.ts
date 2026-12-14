export type ProcessStep = {
  title: string;
  detail: string;
};

const en: ProcessStep[] = [
  { title: "Listen first", detail: "Understand what users and the team need." },
  { title: "Agree on priorities", detail: "Decide together what to tackle first." },
  { title: "Share responsibility", detail: "Lead when needed and make room for others to contribute." },
  { title: "Learn from what ships", detail: "Review what worked and improve the next iteration." },
];

const es: ProcessStep[] = [
  { title: "Escuchar primero", detail: "Entender qué necesitan los usuarios y el equipo." },
  { title: "Acordar prioridades", detail: "Decidir juntos qué abordar primero." },
  { title: "Compartir la responsabilidad", detail: "Liderar cuando hace falta y dar espacio a los demás." },
  { title: "Aprender de cada entrega", detail: "Revisar qué funcionó y mejorar en la siguiente iteración." },
];

export function getProcessSteps(lang: string = "en"): ProcessStep[] {
  return lang === "es" ? es : en;
}
