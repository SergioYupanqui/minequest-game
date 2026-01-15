# Guía de Despliegue - Minequest

## Problema: Los CSS no se cargan en producción

Si los estilos CSS no se cargan al desplegar, sigue estos pasos:

## Solución 1: Reconstruir con configuración correcta

1. **Asegúrate de que `vite.config.js` tenga `base: './'`**:
```js
export default defineConfig({
  base: './', // Rutas relativas
  // ... resto de configuración
})
```

2. **Reconstruir el proyecto**:
```bash
npm run build
```

3. **Verificar que `dist/index.html` use rutas relativas**:
```html
<!-- Debe ser así: -->
<link rel="stylesheet" href="./assets/index-xxx.css">
<script src="./assets/index-xxx.js"></script>

<!-- NO así: -->
<link rel="stylesheet" href="/assets/index-xxx.css">
```

## Solución 2: Para GitHub Pages

Si estás usando GitHub Pages, necesitas:

1. **Configurar el repositorio**:
   - Ve a Settings > Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` o `main` (según tu configuración)
   - Folder: `/dist` o `/root`

2. **Si el repositorio NO está en la raíz** (ej: `username.github.io/repo-name`):
   - Cambia `base` en `vite.config.js` a: `base: '/proyecto-huawei-natalia/'`
   - O usa el workflow de GitHub Actions incluido

## Solución 3: Verificar rutas de assets

Asegúrate de que las imágenes también usen rutas relativas:

```jsx
// ✅ Correcto
<img src="./assets/logo.png" />

// ❌ Incorrecto
<img src="/assets/logo.png" />
```

## Solución 4: Servidor local de prueba

Antes de desplegar, prueba localmente:

```bash
npm run build
npm run preview
```

Esto te mostrará cómo se verá en producción.

## Comandos útiles

```bash
# Limpiar y reconstruir
rm -rf dist
npm run build

# Verificar el build
npm run preview

# Verificar archivos generados
ls -la dist/
ls -la dist/assets/
```

## Verificación

Después del build, verifica:

1. ✅ `dist/index.html` existe
2. ✅ `dist/assets/` contiene los CSS y JS
3. ✅ Las rutas en `index.html` son relativas (`./assets/...`)
4. ✅ Las imágenes están en `dist/assets/` o `public/`

## Si el problema persiste

1. Abre las herramientas de desarrollador (F12)
2. Ve a la pestaña Network
3. Recarga la página
4. Busca los archivos CSS que fallan
5. Verifica la URL completa que está intentando cargar
6. Compara con la ruta real del archivo

