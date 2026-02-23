export const REGIONS = [
  "Amazonas",
  "Áncash",
  "Apurímac",
  "Arequipa",
  "Ayacucho",
  "Cajamarca",
  "Callao",
  "Cusco",
  "Huancavelica",
  "Huánuco",
  "Ica",
  "Junín",
  "La Libertad",
  "Lambayeque",
  "Lima",
  "Loreto",
  "Madre de Dios",
  "Moquegua",
  "Pasco",
  "Piura",
  "Puno",
  "San Martín",
  "Tacna",
  "Tumbes",
  "Ucayali"
] as const;

export const ANCASH_INFO = {
  region: "Áncash",
  canonMinero: "S/ 1,250 millones (referencial, MVP)",
  metalPrincipal: "Cobre y Zinc",
  yearPeak: 2022,
  empresaDestacada: "Antamina (referencial, MVP)"
} as const;

export type MissionPlaceId =
  | "plaza"
  | "colegio"
  | "salud"
  | "parque"
  | "municipalidad";

export type Mission = {
  id: MissionPlaceId;
  name: string;
  short: string;
  rewardPoints: number;
  successFact: {
    yearBuilt: number;
    metal: string;
    peopleImpacted: number;
    canonUse: string;
  };
};

export const MISSIONS: Mission[] = [
  {
    id: "plaza",
    name: "Local Comunal de San Ildefonso de Llanqui (Aija)",
    short: "Explora el local comunal y toma una foto de evidencia para validar la obra.",
    rewardPoints: 100,
    successFact: {
      yearBuilt: 2025,
      metal: "—",
      peopleImpacted: 0,
      canonUse: "Local comunal con estructura de concreto y servicios básicos, para uso comunitario."
    }
  },
  {
    id: "colegio",
    name: "Infraestructura educativa COAR Áncash (Cátac)",
    short: "Explora la infraestructura educativa y toma una foto de evidencia para validar la obra.",
    rewardPoints: 100,
    successFact: {
      yearBuilt: 2025,
      metal: "—",
      peopleImpacted: 0,
      canonUse: "Nueva infraestructura educativa (COAR) entregada para estudiantes y docentes."
    }
  },
  {
    id: "salud",
    name: "Agua potable y saneamiento (Huarmey)",
    short: "Explora la obra de agua/saneamiento y toma una foto de evidencia para validar la obra.",
    rewardPoints: 100,
    successFact: {
      yearBuilt: 2025,
      metal: "—",
      peopleImpacted: 0,
      canonUse: "Sistema integral de agua potable y saneamiento (PTAP/PTAR, reservorios, bombeo y conexiones)."
    }
  },
  {
    id: "parque",
    name: "Mejoramiento vial Huántar – San Marcos – PE-14A (Succha)",
    short: "Explora el tramo vial mejorado y toma una foto de evidencia para validar la obra.",
    rewardPoints: 100,
    successFact: {
      yearBuilt: 2025,
      metal: "—",
      peopleImpacted: 0,
      canonUse: "Rehabilitación y mejoramiento de carretera departamental para mejorar conectividad."
    }
  },
  {
    id: "municipalidad",
    name: "Centro de Educación Inicial Santa Rosa (Cajacay)",
    short: "Explora el centro educativo inicial y toma una foto de evidencia para validar la obra.",
    rewardPoints: 100,
    successFact: {
      yearBuilt: 2021,
      metal: "—",
      peopleImpacted: 0,
      canonUse: "Infraestructura educativa inicial para niñas y niños, en coordinación con la municipalidad local."
    }
  }
];

export type TriviaQuestion = {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
};

export const TRIVIA: TriviaQuestion[] = [
  {
    id: "q1",
    prompt: "¿Cuál es el principal metal extraído en Áncash (referencial para el MVP)?",
    options: ["Oro", "Cobre", "Plata", "Hierro"],
    correctIndex: 1
  },
  {
    id: "q2",
    prompt: "¿Qué es el canon minero?",
    options: [
      "Un impuesto municipal por parques",
      "Una parte de los ingresos por minería que se redistribuye a regiones y municipios",
      "Un pago voluntario de las empresas a colegios",
      "Un bono directo a los trabajadores mineros"
    ],
    correctIndex: 1
  },
  {
    id: "q3",
    prompt: "¿Qué institución suele beneficiarse con inversión del canon minero?",
    options: ["Municipalidades y gobiernos regionales", "Solo empresas privadas", "Solo universidades extranjeras", "Solo ONG internacionales"],
    correctIndex: 0
  },
  {
    id: "q4",
    prompt: "¿Por qué es importante la participación ciudadana en el seguimiento de obras?",
    options: ["Para aumentar rumores", "Para validar evidencias, proponer mejoras y fortalecer la confianza", "Para evitar aprendizaje", "Para reemplazar a las municipalidades"],
    correctIndex: 1
  }
];

