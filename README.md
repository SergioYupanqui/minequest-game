## MineQuest Perú

Juego educativo interactivo (Perú) con **registro + avatar IA + mapa del Perú + misiones + trivia + puntaje final**.

### Stack

- **Frontend**: Next.js (React) + Tailwind + Zustand
- **Datos**: guardado local en el navegador (Zustand + `localStorage`)
- **IA**: generación de avatar vía OpenAI (API Route de Next.js)

### Estructura

```
apps/
  web/    # Next.js (flujo completo del juego)
```

### Requisitos

- Node.js 18+ (probado con Node 22)
- pnpm

### Cómo ejecutar (dev)

1) Configura variables de entorno:

- `apps/web/env.example` → crea `apps/web/.env.local` con esos valores

2) Instala dependencias y levanta:

```bash
pnpm install
pnpm dev
```

- Web: `http://localhost:3000`

