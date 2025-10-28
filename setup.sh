#!/bin/bash

BASE_URL="http://localhost:3000/api"

echo "=== Creando Permisos ==="
# Usuarios
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"users:create","description":"Crear usuarios","resource":"users","action":"create"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"users:read","description":"Leer usuarios","resource":"users","action":"read"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"users:update","description":"Actualizar usuarios","resource":"users","action":"update"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"users:delete","description":"Eliminar usuarios","resource":"users","action":"delete"}'

# Roles
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"roles:create","description":"Crear roles","resource":"roles","action":"create"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"roles:read","description":"Leer roles","resource":"roles","action":"read"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"roles:update","description":"Actualizar roles","resource":"roles","action":"update"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"roles:delete","description":"Eliminar roles","resource":"roles","action":"delete"}'

# Permissions
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"permissions:create","description":"Crear permisos","resource":"permissions","action":"create"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"permissions:read","description":"Leer permisos","resource":"permissions","action":"read"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"permissions:update","description":"Actualizar permisos","resource":"permissions","action":"update"}'
curl -X POST $BASE_URL/permissions -H "Content-Type: application/json" -d '{"name":"permissions:delete","description":"Eliminar permisos","resource":"permissions","action":"delete"}'

echo -e "\n=== Creando Roles ==="
# Admin
curl -X POST $BASE_URL/roles -H "Content-Type: application/json" -d '{"name":"admin","description":"Administrador del sistema","permissionIds":[1,2,3,4,5,6,7,8,9,10,11,12]}'

# Moderator
curl -X POST $BASE_URL/roles -H "Content-Type: application/json" -d '{"name":"moderator","description":"Moderador","permissionIds":[2,3,6,7,10,11]}'

# User
curl -X POST $BASE_URL/roles -H "Content-Type: application/json" -d '{"name":"user","description":"Usuario regular","permissionIds":[2,6,10]}'

echo -e "\n=== Creando Usuario Admin ==="
curl -X POST $BASE_URL/auth/register -H "Content-Type: application/json" -d '{"email":"admin@sistema.com","password":"Admin123!","firstName":"Super","lastName":"Admin","roleIds":[1]}'

echo -e "\n\n=== Setup Completado ==="
echo "Usuario admin creado:"
echo "  Email: admin@sistema.com"
echo "  Password: Admin123!"