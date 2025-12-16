#!/bin/bash
# Script para crear el archivo .env si no existe

ENV_FILE=".env"

if [ ! -f "$ENV_FILE" ]; then
    echo "VITE_API_BASE_URL=http://localhost:9090/api/v1/support-tickets" > "$ENV_FILE"
    echo "Archivo .env creado exitosamente!"
else
    echo "El archivo .env ya existe."
fi

