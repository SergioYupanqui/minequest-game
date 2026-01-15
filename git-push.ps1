# Script PowerShell para subir proyecto a GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Subiendo proyecto a GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar si git está instalado
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Git no está instalado" -ForegroundColor Red
    Read-Host "Presiona Enter para salir"
    exit 1
}

Write-Host "[1/6] Verificando estado de Git..." -ForegroundColor Yellow
git status
Write-Host ""

Write-Host "[2/6] Agregando todos los archivos..." -ForegroundColor Yellow
git add .
Write-Host ""

Write-Host "[3/6] Verificando cambios..." -ForegroundColor Yellow
$status = git status --porcelain
if (-not $status) {
    Write-Host "No hay cambios para commitear." -ForegroundColor Yellow
    Write-Host "Continuando con push..." -ForegroundColor Yellow
} else {
    Write-Host "[4/6] Haciendo commit..." -ForegroundColor Yellow
    git commit -m "Update: Minequest project with CSS fixes and technical documentation"
    Write-Host ""
}

Write-Host "[5/6] Configurando remoto..." -ForegroundColor Yellow
$remoteUrl = "https://github.com/SergioYupanqui/proyecto-huawei-natalia.git"
$existingRemote = git remote get-url origin 2>$null
if (-not $existingRemote) {
    Write-Host "Agregando remoto..." -ForegroundColor Green
    git remote add origin $remoteUrl
} else {
    Write-Host "Remoto ya configurado. Actualizando..." -ForegroundColor Green
    git remote set-url origin $remoteUrl
}
Write-Host ""

Write-Host "[6/6] Subiendo a GitHub..." -ForegroundColor Yellow
$currentBranch = git branch --show-current
if (-not $currentBranch) {
    Write-Host "Creando rama main..." -ForegroundColor Yellow
    git checkout -b main
    $currentBranch = "main"
}

Write-Host "Rama actual: $currentBranch" -ForegroundColor Cyan
Write-Host ""
Write-Host "Nota: Si es la primera vez, GitHub puede pedirte autenticación." -ForegroundColor Yellow
Write-Host ""

git push -u origin $currentBranch

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "¡Push completado exitosamente!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Repositorio: $remoteUrl" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "ERROR en el push" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Posibles causas:" -ForegroundColor Yellow
    Write-Host "1. El repositorio no existe en GitHub" -ForegroundColor White
    Write-Host "2. Problemas de autenticación" -ForegroundColor White
    Write-Host "3. Conflicto con commits remotos" -ForegroundColor White
    Write-Host ""
    Write-Host "Intenta manualmente:" -ForegroundColor Cyan
    Write-Host "  git push -u origin $currentBranch" -ForegroundColor White
    Write-Host ""
    Write-Host "O si necesitas hacer force push (CUIDADO):" -ForegroundColor Yellow
    Write-Host "  git push -u origin $currentBranch --force" -ForegroundColor White
}

Write-Host ""
Read-Host "Presiona Enter para salir"

