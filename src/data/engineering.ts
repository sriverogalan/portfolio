type Article = { title: string; paragraphs: string[] };
type Note = { topic: string; en: Article; es: Article };

export const notes: Note[] = [
  {
    topic: "Java 21",
    es: {
      title: "Cómo acotar una migración a Java 21",
      paragraphs: [
        "En Next Digital migré Acciona Flights a Java 21 en menos de dos semanas. Para estimar un trabajo así, la primera pregunta que haría es qué tiene que seguir funcionando exactamente igual el día del cambio.",
        "Separaría la actualización del entorno de ejecución de los cambios en el código. Empezaría por identificar las versiones del compilador, las dependencias y la imagen de despliegue. Si una librería impide arrancar el servicio, quiero poder localizarla sin revisar a la vez una refactorización de negocio.",
        "Después elegiría una operación crítica y compararía su comportamiento con la misma entrada en ambos entornos. En un servicio de vuelos, por ejemplo, probaría una salida cerca de medianoche con distintas zonas horarias. Si la fecha cambia para el usuario, que el servicio compile sirve de poco.",
        "Dejaría el uso de nuevas funciones del lenguaje para otra entrega. Así, si hay que volver a la versión anterior, el equipo puede hacerlo sin deshacer cambios funcionales.",
      ],
    },
    en: {
      title: "Scoping a migration to Java 21",
      paragraphs: [
        "At Next Digital I migrated Acciona Flights to Java 21 in under two weeks. To estimate a migration like this, my first question is which behaviours need to stay exactly the same on release day.",
        "I would separate the runtime upgrade from changes to business logic. I’d start with the compiler, dependencies and deployment image. If a library prevents startup, I want to isolate it without reviewing a business refactor at the same time.",
        "Next I’d run a critical operation with identical inputs in both environments. For a flight service, one example is a departure near midnight across time zones. A successful build means very little if the passenger sees the wrong date.",
        "I’d save new language features for another release. That way the team can roll back the runtime without undoing a feature change.",
      ],
    },
  },
  {
    topic: "Spring Boot",
    es: {
      title: "Dónde termina Excel y empieza el dominio",
      paragraphs: [
        "En la plataforma de EPIs de Würth convivían la importación masiva desde Excel y el registro de entregas desde una app móvil. Codiseñé el backend con Java y Spring Boot. Una decisión clave fue separar las reglas de entrega de los formatos de entrada.",
        "Imagina que mañana cambia el nombre de una columna. Ese cambio debería afectar al lector de Excel. En cambio, si cambia el criterio que determina si una entrega es válida, interesa que la misma regla se aplique a todos los canales.",
        "Una forma de hacerlo es traducir cada fila a una petición que el caso de uso entienda. El adaptador conoce hojas, celdas y formatos. El dominio recibe los datos de la entrega y decide qué hacer con ellos.",
        "La separación añade trabajo de traducción. Empieza a compensar cuando puedes comprobar una regla con un ejemplo de entrega, sin construir una hoja de cálculo ni arrancar la aplicación móvil.",
      ],
    },
    en: {
      title: "Where Excel ends and the domain begins",
      paragraphs: [
        "Würth’s PPE platform combined bulk Excel imports with a mobile delivery workflow. I co-designed the Java and Spring Boot backend. One key decision was to keep delivery rules independent of input formats.",
        "Imagine a column gets renamed tomorrow. That change belongs in the spreadsheet reader. A change to what makes a delivery valid, on the other hand, should apply across all channels.",
        "One way to achieve this is to translate each row into a request the use case understands. The adapter knows about sheets, cells and formats. The domain receives delivery data and decides what to do with it.",
        "Mapping adds work. It starts to pay off when you can check a rule with a sample delivery without building a spreadsheet or launching the mobile app.",
      ],
    },
  },
  {
    topic: "Air Europa",
    es: {
      title: "Qué compartir entre 15 módulos de un ERP",
      paragraphs: [
        "En Air Europa lideré la renovación del frontend de un ERP interno de 15 módulos y lancé una librería compartida. Una de las preguntas más útiles al diseñar una librería es qué partes de la interfaz deberían cambiar juntas.",
        "Pensemos en dos pantallas con una tabla de resultados. Pueden compartir el modo de ordenar, la navegación con teclado y la presentación de una lista vacía. Los permisos para editar cada fila pertenecen al módulo que conoce la operación.",
        "Si cada módulo necesita un parámetro propio para usar la tabla, revisaría ese límite. Prefiero que el componente permita insertar acciones específicas y que cada módulo decida cuáles mostrar.",
        "Para valorar una abstracción, propondría un cambio concreto al equipo. Si corregimos el foco del teclado en un lugar, ¿se benefician todas las pantallas? Si cambia un permiso, ¿podemos tocar solo el módulo afectado?",
      ],
    },
    en: {
      title: "What to share across 15 ERP modules",
      paragraphs: [
        "At Air Europa I led the frontend rebuild of a 15-module internal ERP and shipped a shared component library. One useful design question is which parts of the interface should change together.",
        "Consider two screens with a results table. Sorting, keyboard navigation and the empty state can be shared. Permission to edit a particular row belongs to the module that understands the operation.",
        "If each module needs its own parameter to use the table, I’d revisit that boundary. I prefer a component that accepts custom actions and lets each module decide which ones to show.",
        "To evaluate the design, I’d bring a concrete change to the team. If we fix keyboard focus in one place, does every screen benefit? If a permission changes, can we update just the affected module?",
      ],
    },
  },
];
