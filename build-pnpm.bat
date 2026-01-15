@echo off
echo ========================================
echo Building Minequest with pnpm
echo ========================================
echo.

REM Verificar si pnpm está instalado
where pnpm >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: pnpm no esta instalado
    echo.
    echo Instala pnpm con:
    echo   npm install -g pnpm
    echo.
    pause
    exit /b 1
)

echo [1/3] Limpiando build anterior...
if exist dist (
    echo Eliminando carpeta dist...
    rmdir /s /q dist
    echo Carpeta dist eliminada.
) else (
    echo No hay carpeta dist para limpiar.
)
echo.

echo [2/3] Instalando dependencias con pnpm...
pnpm install
if %errorlevel% neq 0 (
    echo ERROR al instalar dependencias
    pause
    exit /b 1
)
echo.

echo [3/3] Construyendo proyecto...
pnpm run build
if %errorlevel% neq 0 (
    echo ERROR al construir el proyecto
    pause
    exit /b 1
)
echo.

echo ========================================
echo Build completado exitosamente!
echo ========================================
echo.
echo Archivos generados en: dist/
echo.
echo Para probar localmente:
echo   pnpm run preview
echo.
echo Para verificar rutas CSS:
echo   Abre dist/index.html y verifica que tenga:
echo   href="./assets/..." (rutas relativas)
echo   NO href="/assets/..." (rutas absolutas)
echo.

pause

