export type SkillGroup = {
  area: string;
  skills: string[];
};

const backend = { area: "Backend", skills: ["Java 8–21", "Spring Boot", "REST", "DDD", "Hexagonal"] };
const frontend = { area: "Frontend", skills: ["Vue", "React", "TypeScript"] };

export function getSkillGroups(lang: string = "en"): SkillGroup[] {
  return [
    backend,
    frontend,
    {
      area: lang === "es" ? "Datos y entrega" : "Data and delivery",
      skills: ["PostgreSQL", "MySQL", "Redis", "Docker", "CI/CD"],
    },
  ];
}
