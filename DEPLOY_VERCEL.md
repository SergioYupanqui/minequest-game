## Despliegue en Vercel (un solo proyecto)

Este repo es un monorepo (`pnpm`) con:
- `apps/web`: Next.js (Vercel recomendado)
- `apps/api`: (legacy) ya no es necesario para el despliegue

### Desplegar `apps/web` en Vercel

1. Crea un proyecto en Vercel y conecta este repositorio.
2. En **Root Directory** selecciona: `apps/web`
3. (Opcional) Revisa **Build & Development Settings**:
   - **Install Command**: `pnpm install`
   - **Build Command**: `pnpm build` (o deja el default de Next)
4. Deploy.

Notas:
- Este MVP guarda el progreso del jugador en **el navegador** (Zustand + `localStorage`).
- No requiere base de datos ni variables de entorno para funcionar en Vercel.

