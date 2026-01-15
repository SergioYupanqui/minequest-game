# Solución Rápida: CSS no se cargan en producción

## Pasos inmediatos:

1. **Abre `vite.config.js`** y verifica que tenga:
```js
base: './',  // ← Esto es CRÍTICO
```

2. **Elimina la carpeta `dist`** si existe:
```bash
# Windows PowerShell
Remove-Item -Recurse -Force dist

# O manualmente desde el explorador
```

3. **Reconstruye el proyecto**:
```bash
npm run build
```

4. **Verifica `dist/index.html`**:
   - Debe tener rutas relativas: `./assets/...`
   - NO debe tener rutas absolutas: `/assets/...`

5. **Prueba localmente**:
```bash
npm run preview
```

## Si usas GitHub Pages:

### Opción A: Repositorio en raíz (username.github.io)
- `base: './'` está bien

### Opción B: Repositorio en subdirectorio (username.github.io/repo-name)
- Cambia a: `base: '/proyecto-huawei-natalia/'`

## Verificación rápida:

Abre `dist/index.html` y busca:
```html
<!-- ✅ CORRECTO -->
<link rel="stylesheet" href="./assets/index-xxx.css">

<!-- ❌ INCORRECTO -->
<link rel="stylesheet" href="/assets/index-xxx.css">
```

Si ves `/assets/` (con barra al inicio), las rutas son absolutas y fallarán en GitHub Pages.

