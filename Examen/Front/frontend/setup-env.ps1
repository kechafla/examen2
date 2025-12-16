# Script para crear el archivo .env si no existe
$envFile = ".env"

if (-not (Test-Path $envFile)) {
    $content = "VITE_API_BASE_URL=http://localhost:9090/api/v1/support-tickets"
    Set-Content -Path $envFile -Value $content
    Write-Host "Archivo .env creado exitosamente!" -ForegroundColor Green
} else {
    Write-Host "El archivo .env ya existe." -ForegroundColor Yellow
}

