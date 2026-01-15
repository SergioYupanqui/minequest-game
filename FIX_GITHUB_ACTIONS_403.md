# Solución: Error 403 en GitHub Actions

## Problema

El workflow de GitHub Actions falla con:
```
remote: Write access to repository not granted.
fatal: unable to access 'https://github.com/...': The requested URL returned error: 403
```

## Causa

El token `GITHUB_TOKEN` necesita permisos explícitos para escribir en el repositorio y crear la rama `gh-pages`.

## Solución Aplicada

He actualizado ambos workflows (`.github/workflows/deploy.yml` y `.github/workflows/deploy-npm.yml`) con:

### 1. Permisos Explícitos
```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

### 2. Actualización de Acciones
- `actions/checkout@v3` → `actions/checkout@v4`
- `actions/setup-node@v3` → `actions/setup-node@v4`

### 3. Mejoras Adicionales
- `pnpm install --frozen-lockfile` (para pnpm)
- `npm ci` (para npm, más rápido y confiable)
- `cname: false` en la acción de deploy

## Pasos Adicionales Necesarios

### 1. Habilitar GitHub Pages en el Repositorio

1. Ve a tu repositorio en GitHub
2. Settings > Pages
3. Source: Deploy from a branch
4. Branch: `gh-pages` (se creará automáticamente)
5. Folder: `/ (root)`
6. Guarda los cambios

### 2. Verificar Permisos del Repositorio

Si el repositorio es privado o tiene restricciones:

1. Ve a Settings > Actions > General
2. En "Workflow permissions", selecciona:
   - ✅ Read and write permissions
   - ✅ Allow GitHub Actions to create and approve pull requests

### 3. Hacer Push de los Cambios

```bash
git add .github/workflows/
git commit -m "Fix GitHub Actions permissions for deployment"
git push
```

## Verificación

Después del push:

1. Ve a: https://github.com/SergioYupanqui/proyecto-huawei-natalia/actions
2. Verifica que el workflow se ejecute sin errores
3. Una vez completado, ve a: https://github.com/SergioYupanqui/proyecto-huawei-natalia/settings/pages
4. Verifica que GitHub Pages esté activo y muestre la URL de tu sitio

## URL del Sitio

Una vez desplegado, tu sitio estará disponible en:
- `https://sergioyupanqui.github.io/proyecto-huawei-natalia/`

## Notas

- El primer despliegue puede tardar unos minutos
- Si el error persiste, verifica que el repositorio tenga GitHub Pages habilitado
- Asegúrate de que la rama `main` tenga los cambios más recientes

