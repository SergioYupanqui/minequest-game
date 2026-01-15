# Script PowerShell para build con pnpm

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Building Minequest with pnpm" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar si pnpm está instalado
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: pnpm no está instalado" -ForegroundColor Red
    Write-Host ""
    Write-Host "Instala pnpm con:" -ForegroundColor Yellow
    Write-Host "  npm install -g pnpm" -ForegroundColor White
    Write-Host ""
    Read-Host "Presiona Enter para salir"
    exit 1
}

Write-Host "[1/3] Limpiando build anterior..." -ForegroundColor Yellow
if (Test-Path "dist") {
    Write-Host "Eliminando carpeta dist..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force dist
    Write-Host "Carpeta dist eliminada." -ForegroundColor Green
} else {
    Write-Host "No hay carpeta dist para limpiar." -ForegroundColor Yellow
}
Write-Host ""

Write-Host "[2/3] Instalando dependencias con pnpm..." -ForegroundColor Yellow
pnpm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR al instalar dependencias" -ForegroundColor Red
    Read-Host "Presiona Enter para salir"
    exit 1
}
Write-Host ""

Write-Host "[3/3] Construyendo proyecto..." -ForegroundColor Yellow
pnpm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR al construir el proyecto" -ForegroundColor Red
    Read-Host "Presiona Enter para salir"
    exit 1
}
Write-Host ""

Write-Host "========================================" -ForegroundColor Green
Write-Host "Build completado exitosamente!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Archivos generados en: dist/" -ForegroundColor Cyan
Write-Host ""
Write-Host "Para probar localmente:" -ForegroundColor Yellow
Write-Host "  pnpm run preview" -ForegroundColor White
Write-Host ""
Write-Host "Para verificar rutas CSS:" -ForegroundColor Yellow
Write-Host "  Abre dist/index.html y verifica que tenga:" -ForegroundColor White
Write-Host "  href=`"./assets/...`" (rutas relativas)" -ForegroundColor Green
Write-Host "  NO href=`"/assets/...`" (rutas absolutas)" -ForegroundColor Red
Write-Host ""

Read-Host "Presiona Enter para salir"

