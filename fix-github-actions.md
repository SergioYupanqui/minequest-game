# Solución Rápida: Error de GitHub Actions

## Error:
```
Error: Dependencies lock file is not found... Supported file patterns: package-lock.json,npm-shrinkwrap.json,yarn.lock
```

## Solución Rápida:

### Paso 1: Generar el archivo de lock

**Si usas pnpm:**
```bash
pnpm install
# Esto generará pnpm-lock.yaml
```

**Si usas npm:**
```bash
npm install
# Esto generará package-lock.json
```

### Paso 2: Agregar el archivo de lock al repositorio

```bash
# Para pnpm:
git add pnpm-lock.yaml
git commit -m "Add pnpm-lock.yaml for GitHub Actions"

# O para npm:
git add package-lock.json
git commit -m "Add package-lock.json for GitHub Actions"
```

### Paso 3: Hacer push

```bash
git push
```

## Workflow Actualizado

He actualizado `.github/workflows/deploy.yml` para usar pnpm correctamente.

El workflow ahora:
1. ✅ Instala pnpm
2. ✅ Usa cache de pnpm
3. ✅ Ejecuta `pnpm install`
4. ✅ Ejecuta `pnpm run build`
5. ✅ Despliega a GitHub Pages

## Verificación

Después del push, verifica en:
https://github.com/SergioYupanqui/proyecto-huawei-natalia/actions

