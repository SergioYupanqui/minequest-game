@echo off
REM Script para reconstruir el proyecto en Windows

echo Limpiando build anterior...
if exist dist rmdir /s /q dist

echo Reconstruyendo proyecto...
call npm run build

echo Build completado!
echo.
echo Verificando rutas en dist/index.html...
findstr /C:"href=\"/assets/" dist\index.html >nul
if %errorlevel% equ 0 (
    echo ADVERTENCIA: Se encontraron rutas absolutas!
    echo Verifica que vite.config.js tenga: base: './'
) else (
    echo Rutas relativas encontradas correctamente
)

echo.
echo Para probar localmente:
echo    npm run preview
echo.
echo Para desplegar:
echo    git add dist/
echo    git commit -m "Build: Fix CSS paths"
echo    git push

pause

