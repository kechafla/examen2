# Sistema de Gestión de Tickets de Soporte

Sistema completo con backend Spring Boot y frontend React para la gestión de tickets de soporte. Todo dockerizado y conectado en la misma red Docker.

## 🚀 Inicio Rápido con Docker (Recomendado)

### Prerrequisitos
- Docker y Docker Compose

### Ejecutar Todo el Stack

1. Navega a la carpeta del backend:
```bash
cd SupportTicket
```

2. Construye y ejecuta todos los contenedores (MySQL, Backend y Frontend):
```bash
docker-compose up --build
```

Esto iniciará:
- ✅ MySQL en el puerto 3306
- ✅ Backend Spring Boot en el puerto 9090
- ✅ Frontend React en el puerto 3000

3. Accede a la aplicación:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:9090/api/v1/support-tickets

### Ejecutar en Segundo Plano

```bash
docker-compose up -d --build
```

## 🛠️ Desarrollo Local (Sin Docker)

### Prerrequisitos
- Docker y Docker Compose (para MySQL y Backend)
- Node.js y npm (para el frontend)

### Ejecutar Backend y MySQL con Docker

1. Navega a la carpeta del backend:
```bash
cd SupportTicket
```

2. Ejecuta solo MySQL y Backend:
```bash
docker-compose up mysql backend --build
```

### Ejecutar Frontend Localmente

1. Navega a la carpeta del frontend:
```bash
cd Front/frontend
```

2. Instala las dependencias:
```bash
npm install
```

3. Crea un archivo `.env` con:
```
VITE_API_BASE_URL=http://localhost:9090/api/v1/support-tickets
```

4. Ejecuta el frontend:
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 📋 Características

### Backend (Spring Boot)
- API REST para gestión de tickets
- Filtros avanzados (búsqueda, estado, moneda, costo, fechas)
- Paginación
- Validación de datos
- Base de datos MySQL

### Frontend (React)
- Interfaz moderna y responsive
- Crear nuevos tickets
- Listar tickets con paginación
- Filtros avanzados
- Validación de formularios

## 🔧 Configuración

### Variables de Entorno

#### Frontend (Docker)
El frontend en Docker usa variables de entorno definidas en el `docker-compose.yml` durante el build. La URL del API se configura automáticamente.

#### Frontend (Desarrollo Local)
Crea un archivo `.env` en `Front/frontend/`:
```
VITE_API_BASE_URL=http://localhost:9090/api/v1/support-tickets
```

### Puertos

**Con Docker (todo el stack):**
- **Frontend**: `http://localhost:3000`
- **Backend**: `http://localhost:9090`
- **MySQL**: `localhost:3306`

**Desarrollo Local:**
- **Frontend**: `http://localhost:5173` (Vite dev server)
- **Backend**: `http://localhost:9090`
- **MySQL**: `localhost:3306`

## 📝 Formato de Ticket

Los tickets deben seguir este formato:
- **Número de Ticket**: `ST-YYYY-NNNNNN` (ej: ST-2025-123456)
- **Categoría**: NETWORK, HARDWARE, o SOFTWARE
- **Estado**: OPEN, IN_PROGRESS, RESOLVED, CLOSED, CANCELLED
- **Prioridad**: LOW, MEDIUM, HIGH, CRITICAL
- **Moneda**: USD o EUR

## 🛠️ Comandos Útiles

### Docker (Todo el Stack)
```bash
# Iniciar todos los servicios
docker-compose up --build

# Iniciar en segundo plano
docker-compose up -d --build

# Detener todos los servicios
docker-compose down

# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql

# Reconstruir un servicio específico
docker-compose up --build frontend

# Ver estado de los contenedores
docker-compose ps

# Detener y eliminar volúmenes (⚠️ elimina la base de datos)
docker-compose down -v
```

### Frontend (Desarrollo Local)
```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview de producción
npm run preview
```

## 🐛 Solución de Problemas

### El frontend no puede conectarse al backend

1. Verifica que el backend esté ejecutándose:
```bash
docker-compose ps
```

2. Verifica que el puerto 9090 esté disponible:
```bash
# En Windows PowerShell
netstat -ano | findstr :9090
```

3. Verifica la URL en el archivo `.env` del frontend

4. Verifica los logs del backend:
```bash
docker-compose logs backend
```

### Error de CORS

El backend ya tiene configuración de CORS habilitada. Si aún tienes problemas, verifica que el backend esté ejecutándose correctamente.

