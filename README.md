## MineQuest Áncash — MVP (Cursor)

MVP de juego educativo interactivo (Áncash, Perú) con **registro + avatar IA (mock) + mapa Perú + mapa Áncash con misiones + trivia + puntaje final**.

### Stack

- **Frontend**: Next.js (React) + Tailwind + Zustand
- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Imágenes**: storage local en `apps/api/uploads/` (servido en `/uploads/*`)
- **IA (MVP)**: funciones mock `transformImageToAvatar()` y `validateLocationImage()`

### Estructura

```
apps/
  api/    # Express + Mongo + uploads + IA mock
  web/    # Next.js (flujo completo del juego)
docker-compose.yml  # MongoDB
```

### Requisitos

- Node.js 18+ (probado con Node 22)
- pnpm
- Docker (para MongoDB)

### Cómo ejecutar (dev)

1) Levanta MongoDB:

```bash
docker compose up -d
```

2) Configura variables de entorno:

- `apps/api/env.example` → crea `apps/api/.env` con esos valores
- `apps/web/env.example` → crea `apps/web/.env.local` con esos valores

3) Instala dependencias y levanta todo:

```bash
pnpm install
pnpm dev
```

- Web: `http://localhost:3000`
- API: `http://localhost:4000/api/health`

### Notas del MVP

- **Región**: solo permite continuar si la región seleccionada es “Ancash/Áncash”.
- **Avatar IA (mock)**: se genera un **SVG cartoon determinístico** basado en el hash de la foto (sin modelos reales).
- **Validación de lugar (mock)**: se simula con una etiqueta “Lugar detectado” (sirve para probar el flujo completo).
- **Participación ciudadana (mock)**: ruta `/participa` para calificar, comentar, subir foto y proponer ideas (guardado en MongoDB).

