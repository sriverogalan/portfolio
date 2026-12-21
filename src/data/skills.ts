import type { Lang } from "../i18n/ui";

export type SkillGroup = {
  area: string;
  skills: string[];
  context?: string;
};

export function getSkillGroups(lang: Lang = "en"): SkillGroup[] {
  const es = lang === "es";
  return [
    { area: "Backend", skills: ["Java 8–21", "Spring Boot", "REST", "JPA", "Hibernate"] },
    {
      area: es ? "Arquitectura" : "Architecture",
      skills: ["DDD", "Hexagonal", es ? "Monolitos modulares" : "Modular monoliths"],
    },
    {
      area: es ? "Datos y rendimiento" : "Data & performance",
      skills: ["Oracle", "PL/SQL", "PostgreSQL", "MySQL", "Redis"],
      context: es
        ? "Optimización de consultas e índices, transacciones complejas y resolución de problemas de concurrencia."
        : "Query and index tuning, complex transactions and concurrency troubleshooting.",
    },
    {
      area: es ? "Pruebas" : "Testing",
      skills: ["JUnit", "Mockito", "Testcontainers", "ArchUnit"],
      context: es
        ? "Pruebas unitarias, de integración y de arquitectura."
        : "Unit, integration and architecture tests.",
    },
    { area: es ? "Seguridad" : "Security", skills: ["Spring Security", "JWT", "Keycloak"] },
    {
      area: es ? "Entrega y operación" : "Delivery & operations",
      skills: ["Docker", "GitLab CI", "GitHub Actions"],
      context: es
        ? "He resuelto incidencias críticas en producción. He hecho consultas puntuales en New Relic, con la monitorización a cargo del cliente."
        : "I’ve resolved critical production incidents and occasionally queried New Relic. The client managed monitoring.",
    },
    { area: "Frontend", skills: ["Vue", "React", "TypeScript", "Vite", "Atomic Design"] },
  ];
}
