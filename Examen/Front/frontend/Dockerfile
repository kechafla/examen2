# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar el resto del código
COPY . .

# Argumento de build para la URL del API
ARG VITE_API_BASE_URL=http://localhost:9090/api/v1/support-tickets
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

# Build de la aplicación
RUN npm run build

# Stage 2: Production - Servir con Nginx
FROM nginx:alpine

# Copiar los archivos build al directorio de nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar configuración personalizada de nginx (opcional)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

