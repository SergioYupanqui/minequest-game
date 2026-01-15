# Guía de Instalación - Minequest

## Requisitos Previos

- Node.js (versión 16 o superior)
- npm (viene incluido con Node.js) o yarn

## Pasos de Instalación

### 1. Instalar Dependencias

```bash
npm install
```

Esto instalará todas las dependencias necesarias:
- React 18.2.0
- React DOM 18.2.0
- Vite 5.0.8
- Plugins y herramientas de desarrollo

### 2. Ejecutar en Modo Desarrollo

```bash
npm run dev
```

El servidor de desarrollo se iniciará en `http://localhost:3000` y se abrirá automáticamente en tu navegador.

### 3. Construir para Producción

```bash
npm run build
```

Esto creará una carpeta `dist` con los archivos optimizados para producción.

### 4. Vista Previa de Producción

```bash
npm run preview
```

Esto iniciará un servidor local para previsualizar la versión de producción.

## Estructura del Proyecto

```
Proyecto-Huawei/
├── public/              # Archivos públicos estáticos
├── src/
│   ├── assets/          # Imágenes y recursos
│   │   ├── logo.png
│   │   └── titulo.png
│   ├── components/      # Componentes React
│   │   ├── StartScreen/
│   │   ├── GameScreen/
│   │   ├── RewardsScreen/
│   │   ├── GameHeader/
│   │   ├── LevelContent/
│   │   ├── StatsModal/
│   │   ├── Particles/
│   │   ├── DimesNotification/
│   │   └── AchievementNotification/
│   ├── context/         # Context API
│   │   └── GameContext.jsx
│   ├── data/           # Datos del juego
│   │   ├── levels.js
│   │   ├── achievements.js
│   │   └── rewards.js
│   ├── App.jsx         # Componente principal
│   ├── main.jsx        # Punto de entrada
│   └── index.css       # Estilos globales
├── index.html          # HTML principal
├── package.json        # Configuración del proyecto
├── vite.config.js     # Configuración de Vite
└── README.md          # Documentación principal
```

## Comandos Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la versión de producción
- `npm run lint` - Ejecuta el linter de ESLint

## Solución de Problemas

### Error: "Cannot find module"
Ejecuta `npm install` nuevamente para reinstalar las dependencias.

### Puerto 3000 ya en uso
Modifica el puerto en `vite.config.js` o cierra la aplicación que está usando el puerto.

### Las imágenes no se cargan
Asegúrate de que los archivos `logo.png` y `titulo.png` estén en la carpeta `src/assets/`.

## Notas Adicionales

- El juego guarda automáticamente el progreso en `localStorage` del navegador
- Para limpiar el progreso guardado, abre la consola del navegador y ejecuta: `localStorage.removeItem('minequest_gameState')`
- El proyecto está optimizado para producción con Vite, que incluye code splitting y minificación automática

