@echo off
echo ========================================
echo Subiendo proyecto a GitHub
echo ========================================
echo.

REM Verificar si git está instalado
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git no esta instalado
    pause
    exit /b 1
)

echo [1/6] Verificando estado de Git...
git status
echo.

echo [2/6] Agregando todos los archivos...
git add .
echo.

echo [3/6] Verificando si hay cambios para commitear...
git diff --cached --quiet
if %errorlevel% equ 0 (
    echo No hay cambios para commitear.
    echo Continuando con push...
) else (
    echo [4/6] Haciendo commit...
    git commit -m "Update: Minequest project with CSS fixes and technical documentation"
    echo.
)

echo [5/6] Configurando remoto (si no existe)...
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo Agregando remoto...
    git remote add origin https://github.com/SergioYupanqui/proyecto-huawei-natalia.git
) else (
    echo Remoto ya configurado.
    git remote set-url origin https://github.com/SergioYupanqui/proyecto-huawei-natalia.git
)
echo.

echo [6/6] Subiendo a GitHub...
git branch --show-current >nul 2>&1
if %errorlevel% neq 0 (
    echo Creando rama main...
    git checkout -b main
)

git push -u origin main
if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo ¡Push completado exitosamente!
    echo ========================================
    echo.
    echo Repositorio: https://github.com/SergioYupanqui/proyecto-huawei-natalia
) else (
    echo.
    echo ========================================
    echo ERROR en el push
    echo ========================================
    echo.
    echo Posibles causas:
    echo 1. El repositorio no existe en GitHub
    echo 2. Problemas de autenticacion
    echo 3. Conflicto con commits remotos
    echo.
    echo Intenta manualmente:
    echo   git push -u origin main
    echo.
    echo O si necesitas hacer force push (CUIDADO):
    echo   git push -u origin main --force
)

echo.
pause

