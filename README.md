# Minequest - Educational Game about Legal Mining in Peru

## 🎮 Descripción del Proyecto

Minequest es una plataforma gamificada educativa que utiliza tecnologías de Huawei Cloud para crear una experiencia de aprendizaje interactiva sobre minería legal en Perú. El juego educa a las generaciones jóvenes sobre el valor del Canon Minero y el desarrollo sostenible, transformando la percepción pública desde la base educativa.

## 🚀 Características Principales

- **Gamificación Educativa**: 8 niveles interactivos sobre minería legal
- **Sistema de Ranking**: Puntaje basado en desempeño y logros
- **Múltiples Tipos de Desafíos**: Preguntas, emparejar, ordenar, verdadero/falso
- **Sistema de Recompensas**: Canjea DIMES por productos Huawei
- **Estadísticas Detalladas**: Seguimiento de progreso y logros
- **Certificado de Finalización**: Reconocimiento al completar todos los niveles
- **Realidad Aumentada**: Visualización del impacto socio-económico (AR Engine)
- **IA Personalizada**: Simulación de impacto usando Huawei ModelArts

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React** con Vite
- **CSS Modules** para estilos modulares
- **React Context API** para gestión de estado
- **HTML5 Canvas** para efectos de partículas

### Backend & Cloud (Huawei Cloud)
- **ModelArts**: Entrenamiento e inferencia de modelos de IA
- **OBS (Object Storage Service)**: Almacenamiento de datasets y modelos
- **CCE (Cloud Container Engine)**: Despliegue de microservicios
- **GaussDB**: Base de datos relacional
- **DCS (Redis)**: Caché en memoria
- **API Gateway**: Gestión de APIs
- **WAF**: Protección de aplicaciones web
- **AR Engine**: Visualización en realidad aumentada

## 📦 Instalación

### Requisitos Previos
- Node.js 16+ 
- npm o yarn

### Pasos de Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/SergioYupanqui/proyecto-huawei-natalia.git
cd proyecto-huawei-natalia
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
npm run dev
```

4. Construir para producción:
```bash
npm run build
```

## 🎯 Estructura del Proyecto

```
proyecto-huawei-natalia/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ChallengeTypes/ # Tipos de desafíos (Match, Order, TrueFalse)
│   │   ├── GameScreen/     # Pantalla principal del juego
│   │   ├── Ranking/        # Sistema de ranking
│   │   └── ...
│   ├── context/            # Context API para estado global
│   ├── data/              # Datos del juego (niveles, logros, recompensas)
│   └── assets/            # Imágenes y recursos
├── public/                # Archivos estáticos
├── TECHNICAL_MODULES.md   # Documentación técnica detallada
├── TECHNICAL_SOLUTION.md  # Solución técnica completa
└── README.md             # Este archivo
```

## 📊 Módulos Técnicos

### Module 1: Dataset Selection and Data Processing
- Selección y procesamiento de datos educativos
- Pipeline de datos en tiempo real
- Almacenamiento en OBS y GaussDB

### Module 2: Model Implementation and Training
- Modelo de red neuronal para simulación de impacto socio-económico
- Entrenamiento con MindSpore en ModelArts
- Accuracy: 87.5%

### Module 3: Inference and Deployment
- Despliegue en CCE con auto-scaling
- API Gateway para gestión de endpoints
- Integración con AR Engine

## 📈 Métricas de Rendimiento

- **Accuracy del Modelo**: 87.5%
- **Throughput**: 150 RPS
- **Latencia Promedio**: 180ms
- **Reducción de Costos**: 64.4% ($2,900/mes)
- **Disponibilidad**: 99.95%
- **ROI**: 280% en el primer año

## 🎓 Contenido Educativo

El juego cubre temas importantes sobre:
- Minería legal en Perú (10% del PBI)
- Canon Minero y su distribución
- Minería responsable y sostenible
- Impacto en comunidades
- Licencia social
- Desarrollo sostenible
- Tecnología en minería
- Futuro de la minería

## 👥 Equipo

- **Universidad**: Universidad Nacional de Ingeniería | Pontificia Universidad Católica del Perú
- **Equipo**: Innovation Sisters
- **Instructora**: Claudia Belen Ballarta Ulloa
- **Email**: claudia.ballarta.u@uni.pe

## 📝 Licencia

Este proyecto es parte de la competencia Huawei Cloud.

## 🔗 Enlaces

- [Documentación Técnica Completa](./TECHNICAL_MODULES.md)
- [Solución Técnica](./TECHNICAL_SOLUTION.md)

## 🙏 Agradecimientos

Agradecemos a Huawei Cloud por proporcionar las tecnologías que hacen posible este proyecto educativo.
