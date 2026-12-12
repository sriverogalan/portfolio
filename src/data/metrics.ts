export type Metric = {
  /** Numeric value used for the count-up animation. */
  value: number;
  /** Prefix shown before the number, e.g. "+" or "-" */
  prefix?: string;
  /** Suffix shown after the number, e.g. "%". */
  suffix?: string;
  label: string;
  /** Product the number comes from. */
  source: string;
};

const en: Metric[] = [
  { prefix: "+", value: 80, suffix: "%", label: "New customers in 12 months", source: "Bohemi40" },
  { prefix: "+", value: 60, suffix: "%", label: "Operational efficiency", source: "Würth PPE" },
  { prefix: "+", value: 40, suffix: "%", label: "Delivery speed", source: "Würth PPE" },
];

const es: Metric[] = [
  { prefix: "+", value: 80, suffix: "%", label: "Clientes nuevos en 12 meses", source: "Bohemi40" },
  { prefix: "+", value: 60, suffix: "%", label: "Eficiencia operativa", source: "Würth EPIs" },
  { prefix: "+", value: 40, suffix: "%", label: "Velocidad de entrega", source: "Würth EPIs" },
];

export function getMetrics(lang: string = "en"): Metric[] {
  return lang === "es" ? es : en;
}
