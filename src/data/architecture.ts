type Node = [label: string, description: string];
type Diagram = Record<"en" | "es", Node[]>;

export const diagrams: Record<string, Diagram> = {
  "wurth-ppe": {
    es: [
      ["Vue · Capacitor", "La app permite registrar la entrega de EPIs y recoger la firma digital."],
      ["Java 21 · Spring Boot", "El dominio concentra las reglas de entrega. La arquitectura hexagonal las mantiene separadas de la lectura de Excel."],
      ["Trazabilidad", "El equipo puede seguir en tiempo real las entregas registradas."],
    ],
    en: [
      ["Vue · Capacitor", "The mobile app records PPE deliveries and collects digital signatures."],
      ["Java 21 · Spring Boot", "The domain holds the delivery rules. Hexagonal architecture keeps those rules independent of Excel parsing."],
      ["Traceability", "The team can track recorded deliveries in real time."],
    ],
  },
  bohemi40: {
    es: [
      ["Vue", "La interfaz reúne las solicitudes de reserva y la consulta de flota."],
      ["Spring Boot", "El backend conecta la gestión de reservas con la disponibilidad de vehículos."],
      ["MySQL", "La base de datos almacena las reservas y los datos de la flota."],
    ],
    en: [
      ["Vue", "The interface brings booking requests and fleet availability together."],
      ["Spring Boot", "The backend connects reservation management to vehicle availability."],
      ["MySQL", "The database stores booking and fleet records."],
    ],
  },
  "better-screenshoot": {
    es: [
      ["Rust", "El motor se encarga de capturar la pantalla en macOS."],
      ["Tauri 2 · Vue", "Desde la barra de menús se accede al editor para anotar y compartir la captura."],
      ["SQLite", "El historial local permite volver a una captura anterior."],
    ],
    en: [
      ["Rust", "The capture engine handles screenshots on macOS."],
      ["Tauri 2 · Vue", "The menu bar app opens an editor for annotating and sharing a capture."],
      ["SQLite", "Local history lets you return to an earlier capture."],
    ],
  },
};
