# Script para subir el proyecto a GitHub
# Ejecutar con: .\deploy-to-github.ps1

Write-Host "Inicializando repositorio Git..." -ForegroundColor Cyan

# Verificar si git está instalado
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Error: Git no está instalado. Por favor instala Git primero." -ForegroundColor Red
    exit 1
}

# Inicializar git si no está inicializado
if (-not (Test-Path .git)) {
    Write-Host "Inicializando repositorio Git..." -ForegroundColor Yellow
    git init
}

# Configurar remoto
Write-Host "Configurando remoto de GitHub..." -ForegroundColor Cyan
$remoteUrl = "https://github.com/SergioYupanqui/proyecto-huawei-natalia.git"

# Verificar si el remoto ya existe
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    Write-Host "Remoto existente encontrado: $existingRemote" -ForegroundColor Yellow
    git remote set-url origin $remoteUrl
    Write-Host "Remoto actualizado a: $remoteUrl" -ForegroundColor Green
} else {
    git remote add origin $remoteUrl
    Write-Host "Remoto agregado: $remoteUrl" -ForegroundColor Green
}

# Agregar todos los archivos
Write-Host "Agregando archivos al staging..." -ForegroundColor Cyan
git add .

# Verificar si hay cambios para commit
$status = git status --porcelain
if (-not $status) {
    Write-Host "No hay cambios para commitear." -ForegroundColor Yellow
    exit 0
}

# Hacer commit
Write-Host "Haciendo commit..." -ForegroundColor Cyan
$commitMessage = "Initial commit: Minequest - Educational game about legal mining in Peru"
git commit -m $commitMessage

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error al hacer commit. Verifica los cambios." -ForegroundColor Red
    exit 1
}

# Verificar rama
$currentBranch = git branch --show-current
if (-not $currentBranch) {
    git checkout -b main
    $currentBranch = "main"
}

Write-Host "Rama actual: $currentBranch" -ForegroundColor Cyan

# Hacer push
Write-Host "Subiendo cambios a GitHub..." -ForegroundColor Cyan
Write-Host "Nota: Si es la primera vez, GitHub puede pedirte autenticación." -ForegroundColor Yellow

git push -u origin $currentBranch

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n¡Proyecto subido exitosamente a GitHub!" -ForegroundColor Green
    Write-Host "URL: $remoteUrl" -ForegroundColor Cyan
} else {
    Write-Host "`nError al hacer push. Verifica:" -ForegroundColor Red
    Write-Host "1. Que el repositorio exista en GitHub" -ForegroundColor Yellow
    Write-Host "2. Que tengas permisos de escritura" -ForegroundColor Yellow
    Write-Host "3. Tu autenticación con GitHub (token o SSH)" -ForegroundColor Yellow
    Write-Host "`nPuedes intentar manualmente con:" -ForegroundColor Cyan
    Write-Host "git push -u origin $currentBranch" -ForegroundColor White
}

