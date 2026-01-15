# Instrucciones para hacer Push a GitHub

## Opción 1: Usar el script (Más fácil)

### En Windows:
1. Doble clic en `git-push.bat`
2. O ejecuta en PowerShell: `.\git-push.ps1`

### En Linux/Mac:
```bash
chmod +x git-push.sh
./git-push.sh
```

## Opción 2: Comandos manuales

Abre una terminal (PowerShell, CMD, o Git Bash) y ejecuta:

```bash
# 1. Verificar estado
git status

# 2. Agregar todos los archivos
git add .

# 3. Hacer commit (si hay cambios)
git commit -m "Update: Minequest project with CSS fixes and technical documentation"

# 4. Configurar remoto (si no está configurado)
git remote add origin https://github.com/SergioYupanqui/proyecto-huawei-natalia.git
# O actualizar si ya existe:
git remote set-url origin https://github.com/SergioYupanqui/proyecto-huawei-natalia.git

# 5. Verificar rama
git branch
# Si no hay rama, crear una:
git checkout -b main

# 6. Hacer push
git push -u origin main
```

## Si hay errores:

### Error: "repository not found"
- Verifica que el repositorio exista en GitHub
- Ve a: https://github.com/SergioYupanqui/proyecto-huawei-natalia
- Si no existe, créalo primero

### Error: "authentication failed"
- Necesitas autenticarte con GitHub
- Opción 1: Usar Personal Access Token
- Opción 2: Configurar SSH keys
- Opción 3: Usar GitHub CLI (`gh auth login`)

### Error: "failed to push some refs"
- Puede haber commits remotos que no tienes localmente
- Intenta primero: `git pull origin main --rebase`
- Luego: `git push -u origin main`

### Si necesitas hacer force push (CUIDADO - sobrescribe el remoto):
```bash
git push -u origin main --force
```

## Verificar que funcionó:

1. Ve a: https://github.com/SergioYupanqui/proyecto-huawei-natalia
2. Deberías ver todos tus archivos
3. Verifica que los archivos CSS estén incluidos

## Notas importantes:

- **NO** hagas push de `node_modules/` (ya está en .gitignore)
- **NO** hagas push de `dist/` si usas GitHub Pages con Actions (el workflow lo genera)
- **SÍ** haz push de todos los archivos fuente en `src/`
- **SÍ** haz push de `package.json`, `vite.config.js`, etc.

