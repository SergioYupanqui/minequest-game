export const achievements = [
  {
    id: 'first_level',
    name: 'Primer Paso',
    description: '¡Completaste tu primer nivel! Sigue así',
    icon: 'target',
    condition: (state) => state.completedLevels.length >= 1
  },
  {
    id: 'half_way',
    name: 'A Medio Camino',
    description: '¡Ya completaste 3 niveles! Vas muy bien',
    icon: 'walk',
    condition: (state) => state.completedLevels.length >= 3
  },
  {
    id: 'master',
    name: 'Maestro Minero',
    description: '¡Completaste todos los niveles! Eres un experto',
    icon: 'crown',
    condition: (state) => state.completedLevels.length >= 5
  },
  {
    id: 'rich',
    name: 'Rico en DIMES',
    description: '¡Acumulaste 500 DIMES! Eres muy bueno',
    icon: 'money',
    condition: (state) => state.totalDimes >= 500
  },
  {
    id: 'perfect',
    name: 'Respuestas Perfectas',
    description: '¡Respondiste correctamente 5 preguntas! ¡Genial!',
    icon: 'star',
    condition: (state) => state.correctAnswers >= 5
  },
  {
    id: 'shopper',
    name: 'Gran Comprador',
    description: '¡Canjeaste tu primera recompensa! ¡Felicidades!',
    icon: 'cart',
    condition: (state) => state.unlockedRewards.length >= 1
  },
  {
    id: 'scholar',
    name: 'Estudiante Aplicado',
    description: 'Completaste 6 niveles con éxito',
    icon: 'education',
    condition: (state) => state.completedLevels.length >= 6
  },
  {
    id: 'expert',
    name: 'Experto en Minería',
    description: 'Completaste todos los niveles con 100% de precisión',
    icon: 'crown',
    condition: (state) => state.completedLevels.length >= 8 && state.correctAnswers === state.totalAnswers && state.totalAnswers >= 8
  },
  {
    id: 'millionaire',
    name: 'Millionario DIMES',
    description: 'Acumulaste más de 1000 DIMES',
    icon: 'money',
    condition: (state) => state.totalDimes >= 1000
  },
  {
    id: 'collector',
    name: 'Gran Coleccionista',
    description: 'Canjeaste 3 o más recompensas',
    icon: 'cart',
    condition: (state) => state.unlockedRewards.length >= 3
  },
  {
    id: 'perfectionist',
    name: 'Perfeccionista',
    description: 'Respondiste 10 preguntas correctamente',
    icon: 'star',
    condition: (state) => state.correctAnswers >= 10
  },
  {
    id: 'dedicated',
    name: 'Dedicado',
    description: 'Respondiste más de 15 preguntas en total',
    icon: 'target',
    condition: (state) => state.totalAnswers >= 15
  }
]

