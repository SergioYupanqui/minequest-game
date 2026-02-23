import type { GameConfig } from "@/store/gameStore";

export const GAME_CONFIG: GameConfig = {
  regions: [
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
  ],
  ancash: {
    region: "Áncash",
    canonMinero: "S/ 1,250 millones (referencial, MVP)",
    metalPrincipal: "Cobre y Zinc",
    yearPeak: 2022,
    empresaDestacada: "Antamina (referencial, MVP)"
  },
  missions: [
    {
      id: "plaza",
      name: "Local Comunal de San Ildefonso de Llanqui (Aija)",
      short: "Explora el local comunal y toma una foto de evidencia para validar la obra.",
      rewardPoints: 100
    },
    {
      id: "salud",
      name: "Agua potable y saneamiento (Huarmey)",
      short: "Explora la obra de agua/saneamiento y toma una foto de evidencia para validar la obra.",
      rewardPoints: 100
    },
    {
      id: "colegio",
      name: "Infraestructura educativa COAR Áncash (Cátac)",
      short: "Explora la infraestructura educativa y toma una foto de evidencia para validar la obra.",
      rewardPoints: 100
    },
    {
      id: "parque",
      name: "Mejoramiento vial Huántar – San Marcos – PE-14A (Succha)",
      short: "Explora el tramo vial mejorado y toma una foto de evidencia para validar la obra.",
      rewardPoints: 100
    },
    {
      id: "municipalidad",
      name: "Centro de Educación Inicial Santa Rosa (Cajacay)",
      short: "Explora el centro educativo inicial y toma una foto de evidencia para validar la obra.",
      rewardPoints: 100
    }
  ],
  trivia: [
    {
      id: "q1",
      prompt: "¿Cuál es el principal metal extraído en Áncash (referencial para el MVP)?",
      options: ["Oro", "Cobre", "Plata", "Hierro"]
    },
    {
      id: "q2",
      prompt: "¿Qué es el canon minero?",
      options: [
        "Un impuesto municipal por parques",
        "Una parte de los ingresos por minería que se redistribuye a regiones y municipios",
        "Un pago voluntario de las empresas a colegios",
        "Un bono directo a los trabajadores mineros"
      ]
    },
    {
      id: "q3",
      prompt: "¿Qué institución suele beneficiarse con inversión del canon minero?",
      options: [
        "Municipalidades y gobiernos regionales",
        "Solo empresas privadas",
        "Solo universidades extranjeras",
        "Solo ONG internacionales"
      ]
    },
    {
      id: "q4",
      prompt: "¿Por qué es importante la participación ciudadana en el seguimiento de obras?",
      options: [
        "Para aumentar rumores",
        "Para validar evidencias, proponer mejoras y fortalecer la confianza",
        "Para evitar aprendizaje",
        "Para reemplazar a las municipalidades"
      ]
    }
  ]
};

