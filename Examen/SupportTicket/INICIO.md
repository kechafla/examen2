# 🚀 Iniciar el Backend con Docker

## Pasos para ejecutar:

1. **Abre PowerShell o Terminal y navega al directorio SupportTicket:**
```powershell
cd C:\Users\karem\OneDrive\Documentos\Examen\SupportTicket
```

2. **Ejecuta Docker Compose:**
```powershell
docker-compose up --build
```

O si quieres ejecutarlo en segundo plano:
```powershell
docker-compose up -d --build
```

## Verificar que está funcionando:

Una vez iniciado, deberías ver:
- ✅ MySQL iniciado y saludable
- ✅ Backend Spring Boot iniciado en el puerto 9090

## Comandos útiles:

```powershell
# Ver logs
docker-compose logs -f

# Ver logs solo del backend
docker-compose logs -f backend

# Detener los servicios
docker-compose down

# Ver estado de los contenedores
docker-compose ps
```

## Nota importante:

El comando `docker-compose up` debe ejecutarse desde el directorio donde está el archivo `docker-compose.yml`, que es el directorio `SupportTicket`.

