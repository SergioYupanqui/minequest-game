export const levels = [
  {
    id: 1,
    title: "Conociendo la Minería Legal",
    progress: 0,
    dialogue: "¡Hola! Te voy a contar algo importante: La minería legal en Perú ayuda mucho a nuestro país. Representa el 10% de todo lo que produce el Perú y el 60% de lo que vendemos a otros países. ¡Es muy importante!",
    scenario: {
      elements: [
        { icon: "school", name: "Escuela", description: "Mejorada con Canon Minero" },
        { icon: "hospital", name: "Hospital", description: "Construido con recursos mineros" },
        { icon: "road", name: "Carretera", description: "Infraestructura desarrollada" }
      ]
    },
    challenge: {
      type: 'multiple-choice',
      question: "¿Cuánto ayuda la minería legal al Perú?",
      options: [
        { text: "5%", correct: false },
        { text: "10%", correct: true },
        { text: "15%", correct: false },
        { text: "20%", correct: false }
      ],
      explanation: "¡Excelente! La minería legal ayuda mucho al Perú: representa el 10% de todo lo que produce nuestro país. Es como si de cada 10 cosas que hace el Perú, 1 viene de la minería legal. ¡Es muy importante para todos!"
    },
    dimesReward: 50
  },
  {
    id: 2,
    title: "El Canon Minero",
    progress: 0,
    dialogue: "¿Sabes qué es el Canon Minero? Es dinero que las empresas mineras dan al Estado (al gobierno) para ayudar a las ciudades y pueblos donde trabajan. ¡Este dinero se usa para construir escuelas, hospitales y carreteras!",
    scenario: {
      elements: [
        { icon: "money", name: "Canon Minero", description: "Recursos para desarrollo" },
        { icon: "education", name: "Educación", description: "Mejora de escuelas" },
        { icon: "water", name: "Agua Potable", description: "Proyectos de saneamiento" }
      ]
    },
    challenge: {
      type: 'multiple-choice',
      question: "¿Qué es el Canon Minero?",
      options: [
        { text: "Un impuesto que pagan las empresas mineras al Estado", correct: true },
        { text: "Un tipo de mineral", correct: false },
        { text: "Una herramienta minera", correct: false },
        { text: "Un método de extracción", correct: false }
      ],
      explanation: "¡Muy bien! El Canon Minero es dinero que las empresas mineras dan al gobierno para ayudar a las comunidades. Con este dinero se construyen escuelas mejores, hospitales nuevos, carreteras y muchas cosas que ayudan a las personas. ¡Es como un regalo para las comunidades!"
    },
    dimesReward: 75
  },
  {
    id: 3,
    title: "Minería Responsable y Sostenible",
    progress: 0,
    dialogue: "La minería legal es responsable. Esto significa que las empresas mineras deben cuidar la naturaleza, plantar árboles donde trabajan, reciclar y hablar con las personas de las comunidades para que todos estén contentos. ¡Todos trabajamos juntos!",
    scenario: {
      elements: [
        { icon: "plant", name: "Revegetación", description: "Restauración ambiental" },
        { icon: "handshake", name: "Comunidad", description: "Diálogo y participación" },
        { icon: "recycle", name: "Reciclaje", description: "Gestión de residuos" }
      ]
    },
    challenge: {
      type: 'match',
      leftItems: [
        { id: 1, text: "Revegetación" },
        { id: 2, text: "Diálogo con comunidades" },
        { id: 3, text: "Reciclaje" }
      ],
      rightItems: [
        { id: 'a', text: "Plantar árboles donde se trabaja" },
        { id: 'b', text: "Hablar con las personas locales" },
        { id: 'c', text: "Reutilizar materiales" }
      ],
      pairs: [
        { left: 1, right: 'a' },
        { left: 2, right: 'b' },
        { left: 3, right: 'c' }
      ],
      explanation: "¡Perfecto! Una minera legal y responsable debe: 1) Cuidar el medio ambiente (revegetación), 2) Hablar con las personas de las comunidades (diálogo), y 3) Reutilizar materiales (reciclaje). ¡Así todos ganamos!",
      dimesReward: 100
    },
    dimesReward: 100
  },
  {
    id: 4,
    title: "Impacto en las Comunidades",
    progress: 0,
    dialogue: "Cuando la minería es legal y responsable, ¡todos ganamos! Las comunidades tienen mejores hospitales, escuelas más bonitas, carreteras nuevas y más trabajos para las personas. ¡Es como construir un futuro mejor juntos!",
    scenario: {
      elements: [
        { icon: "briefcase", name: "Empleo", description: "Oportunidades laborales" },
        { icon: "construction", name: "Infraestructura", description: "Carreteras y puentes" },
        { icon: "lightbulb", name: "Tecnología", description: "Acceso a internet y energía" }
      ]
    },
    challenge: {
      type: 'order',
      question: "Ordena los pasos del impacto positivo de la minería legal:",
      items: [
        { id: 1, text: "Las empresas mineras pagan el Canon Minero" },
        { id: 2, text: "El gobierno distribuye los recursos a las comunidades" },
        { id: 3, text: "Se construyen hospitales, escuelas y carreteras" },
        { id: 4, text: "Las comunidades mejoran su calidad de vida" }
      ],
      correctOrder: [1, 2, 3, 4],
      explanation: "¡Genial! La minería legal ayuda de muchas formas: con el Canon Minero se construyen hospitales mejores, escuelas más grandes, carreteras y también crea trabajos para muchas personas. ¡Es como una cadena de ayuda donde todos ganamos!",
      dimesReward: 125
    },
    dimesReward: 125
  },
  {
    id: 5,
    title: "Licencia Social",
    progress: 0,
      dialogue: "La licencia social es cuando las personas de una comunidad dicen '¡Sí, estamos de acuerdo!' a un proyecto minero. Para obtenerla, las empresas deben hablar con las personas, ser honestas y mostrar que realmente ayudan a la comunidad. ¡Es como pedir permiso antes de hacer algo importante!",
    scenario: {
      elements: [
        { icon: "dialogue", name: "Diálogo", description: "Comunicación constante" },
        { icon: "eye", name: "Transparencia", description: "Información clara" },
        { icon: "check", name: "Aceptación", description: "Licencia social obtenida" }
      ]
    },
    challenge: {
      type: 'multiple-choice',
      question: "¿Qué es la licencia social?",
      options: [
        { text: "Un documento del gobierno", correct: false },
        { text: "La aceptación de las comunidades hacia proyectos mineros", correct: true },
        { text: "Un tipo de mineral", correct: false },
        { text: "Un permiso ambiental", correct: false }
      ],
      explanation: "¡Excelente respuesta! La licencia social es cuando las personas de una comunidad están de acuerdo con un proyecto minero. Se obtiene hablando mucho con las personas, siendo honestos y mostrando que realmente ayudan a la comunidad. ¡Es como pedir permiso a tus vecinos antes de hacer algo grande!"
    },
    dimesReward: 150
  },
  {
    id: 6,
    title: "Desarrollo Sostenible",
    progress: 0,
    dialogue: "El desarrollo sostenible significa que podemos usar los recursos naturales hoy, pero sin dañar el planeta para las futuras generaciones. La minería legal debe equilibrar el crecimiento económico con el cuidado del medio ambiente.",
    scenario: {
      elements: [
        { icon: "plant", name: "Conservación", description: "Protección de áreas naturales" },
        { icon: "recycle", name: "Economía Circular", description: "Reutilización de recursos" },
        { icon: "lightbulb", name: "Innovación", description: "Tecnologías limpias" }
      ]
    },
    challenge: {
      type: 'truefalse',
      question: "El desarrollo sostenible en minería busca equilibrar el crecimiento económico con el cuidado del medio ambiente.",
      correctAnswer: true,
      explanation: "¡Correcto! El desarrollo sostenible busca un equilibrio entre el crecimiento económico necesario para el desarrollo y la protección del medio ambiente, asegurando que las futuras generaciones también puedan disfrutar de los recursos naturales.",
      dimesReward: 175
    },
    dimesReward: 175
  },
  {
    id: 7,
    title: "Tecnología en Minería",
    progress: 0,
    dialogue: "La tecnología moderna hace que la minería sea más segura y eficiente. Con herramientas como drones, sensores y sistemas de monitoreo, podemos extraer minerales de manera más responsable y segura para todos.",
    scenario: {
      elements: [
        { icon: "lightbulb", name: "Automatización", description: "Procesos más seguros" },
        { icon: "eye", name: "Monitoreo", description: "Seguimiento en tiempo real" },
        { icon: "construction", name: "Innovación", description: "Tecnologías avanzadas" }
      ]
    },
    challenge: {
      type: 'multiple-choice',
      question: "¿Cómo ayuda la tecnología en la minería moderna?",
      options: [
        { text: "Hace la minería más peligrosa", correct: false },
        { text: "Mejora la seguridad y eficiencia", correct: true },
        { text: "No tiene ningún impacto", correct: false },
        { text: "Solo aumenta los costos", correct: false }
      ],
      explanation: "¡Excelente! La tecnología moderna permite monitorear en tiempo real, automatizar procesos peligrosos y hacer la minería más segura tanto para los trabajadores como para el medio ambiente."
    },
    dimesReward: 200
  },
  {
    id: 8,
    title: "El Futuro de la Minería",
    progress: 0,
    dialogue: "El futuro de la minería en Perú es prometedor cuando se hace de manera legal y responsable. Con educación, tecnología y compromiso con las comunidades, podemos construir un sector minero que beneficie a todos los peruanos.",
    scenario: {
      elements: [
        { icon: "education", name: "Educación", description: "Formación continua" },
        { icon: "handshake", name: "Colaboración", description: "Trabajo conjunto" },
        { icon: "rocket", name: "Innovación", description: "Futuro sostenible" }
      ]
    },
    challenge: {
      type: 'multiple-choice',
      question: "¿Qué se necesita para un futuro minero exitoso en Perú?",
      options: [
        { text: "Solo extraer más minerales", correct: false },
        { text: "Educación, tecnología y compromiso con comunidades", correct: true },
        { text: "Ignorar las leyes ambientales", correct: false },
        { text: "Trabajar sin supervisión", correct: false }
      ],
      explanation: "¡Perfecto! Un futuro minero exitoso requiere educación para todos, tecnología moderna para operaciones más seguras y eficientes, y un compromiso genuino con las comunidades para construir juntos un Perú mejor."
    },
    dimesReward: 250
  }
]

