# Configuración de GitHub Actions

## Problema: Error con cache de npm

Si ves el error:
```
Error: Dependencies lock file is not found... Supported file patterns: package-lock.json,npm-shrinkwrap.json,yarn.lock
```

## Solución

He creado dos workflows:

### Opción 1: Usar pnpm (Recomendado si usas pnpm)

El archivo `.github/workflows/deploy.yml` está configurado para usar pnpm.

**Antes de hacer push, asegúrate de tener `pnpm-lock.yaml`:**

```bash
# Generar pnpm-lock.yaml
pnpm install
```

Luego haz commit del archivo `pnpm-lock.yaml`:
```bash
git add pnpm-lock.yaml
git commit -m "Add pnpm-lock.yaml"
git push
```

### Opción 2: Usar npm (Alternativa)

Si prefieres usar npm, puedes:

1. **Renombrar el workflow:**
   - Renombra `.github/workflows/deploy-npm.yml` a `.github/workflows/deploy.yml`
   - O elimina `.github/workflows/deploy.yml` y usa `deploy-npm.yml`

2. **Generar package-lock.json:**
```bash
npm install
```

3. **Hacer commit:**
```bash
git add package-lock.json
git commit -m "Add package-lock.json for GitHub Actions"
git push
```

## Verificación

Después de hacer push, ve a:
- https://github.com/SergioYupanqui/proyecto-huawei-natalia/actions

Deberías ver el workflow ejecutándose. Si hay errores, revisa los logs.

## Nota sobre el cache

El workflow ahora usa `cache: 'pnpm'` en lugar de `cache: 'npm'`, lo cual requiere que exista `pnpm-lock.yaml`.

Si no tienes `pnpm-lock.yaml`, puedes:
1. Ejecutar `pnpm install` localmente para generarlo
2. O usar el workflow alternativo con npm (`deploy-npm.yml`)

