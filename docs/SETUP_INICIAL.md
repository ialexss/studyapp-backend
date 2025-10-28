# Setup Inicial del Sistema

Este documento describe cómo configurar el sistema por primera vez con datos iniciales.

## Paso 1: Iniciar la Aplicación

```bash
npm run start:dev
```

## Paso 2: Crear Permisos Básicos

Ejecuta estos comandos para crear los permisos fundamentales del sistema:

```bash
# Permisos de Usuarios
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"users:create","description":"Crear usuarios","resource":"users","action":"create"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"users:read","description":"Leer usuarios","resource":"users","action":"read"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"users:update","description":"Actualizar usuarios","resource":"users","action":"update"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"users:delete","description":"Eliminar usuarios","resource":"users","action":"delete"}'

# Permisos de Roles
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"roles:create","description":"Crear roles","resource":"roles","action":"create"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"roles:read","description":"Leer roles","resource":"roles","action":"read"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"roles:update","description":"Actualizar roles","resource":"roles","action":"update"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"roles:delete","description":"Eliminar roles","resource":"roles","action":"delete"}'

# Permisos de Permisos
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"permissions:create","description":"Crear permisos","resource":"permissions","action":"create"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"permissions:read","description":"Leer permisos","resource":"permissions","action":"read"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"permissions:update","description":"Actualizar permisos","resource":"permissions","action":"update"}'
curl -X POST http://localhost:3000/api/permissions -H "Content-Type: application/json" -d '{"name":"permissions:delete","description":"Eliminar permisos","resource":"permissions","action":"delete"}'
```

## Paso 3: Crear Roles Básicos

### Rol de Administrador (todos los permisos)
```bash
curl -X POST http://localhost:3000/api/roles -H "Content-Type: application/json" -d '{
  "name": "admin",
  "description": "Administrador del sistema con acceso total",
  "permissionIds": [1,2,3,4,5,6,7,8,9,10,11,12]
}'
```

### Rol de Moderador (permisos de lectura y actualización)
```bash
curl -X POST http://localhost:3000/api/roles -H "Content-Type: application/json" -d '{
  "name": "moderator",
  "description": "Moderador con permisos limitados",
  "permissionIds": [2,3,6,7,10,11]
}'
```

### Rol de Usuario (solo lectura)
```bash
curl -X POST http://localhost:3000/api/roles -H "Content-Type: application/json" -d '{
  "name": "user",
  "description": "Usuario regular con permisos de lectura",
  "permissionIds": [2,6,10]
}'
```

## Paso 4: Crear Usuario Administrador

```bash
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" -d '{
  "email": "admin@sistema.com",
  "password": "Admin123!",
  "firstName": "Super",
  "lastName": "Admin",
  "roleIds": [1]
}'
```

**Guarda el token que se retorna en la respuesta.**

## Paso 5: Verificar el Setup

```bash
# Login como admin
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d '{
  "email": "admin@sistema.com",
  "password": "Admin123!"
}'
```

## Script de Setup Completo

Puedes ejecutar todos los comandos de una vez con este script bash:

```bash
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
```

Guarda este script como `setup.sh` y ejecútalo:

```bash
chmod +x setup.sh
./setup.sh
```

## Estructura de Permisos Creada

| ID | Nombre | Recurso | Acción |
|----|--------|---------|--------|
| 1 | users:create | users | create |
| 2 | users:read | users | read |
| 3 | users:update | users | update |
| 4 | users:delete | users | delete |
| 5 | roles:create | roles | create |
| 6 | roles:read | roles | read |
| 7 | roles:update | roles | update |
| 8 | roles:delete | roles | delete |
| 9 | permissions:create | permissions | create |
| 10 | permissions:read | permissions | read |
| 11 | permissions:update | permissions | update |
| 12 | permissions:delete | permissions | delete |

## Roles Creados

| ID | Nombre | Descripción | Permisos |
|----|--------|-------------|----------|
| 1 | admin | Administrador total | Todos (1-12) |
| 2 | moderator | Moderador | Lectura/Escritura (2,3,6,7,10,11) |
| 3 | user | Usuario regular | Solo lectura (2,6,10) |

## Próximos Pasos

1. **Prueba el Login**: Usa las credenciales del admin para hacer login
2. **Crea más usuarios**: Con diferentes roles para probar los permisos
3. **Agrega permisos personalizados**: Para los recursos específicos de tu aplicación
4. **Protege tus endpoints**: Usa los guards y decoradores en tus controladores

## Agregar Permisos para Nuevos Recursos

Cuando agregues nuevos módulos a tu aplicación, crea los permisos correspondientes:

```bash
# Ejemplo: Permisos para módulo de Productos
curl -X POST http://localhost:3000/api/permissions -H "Authorization: Bearer TU_TOKEN" -H "Content-Type: application/json" -d '{"name":"products:create","description":"Crear productos","resource":"products","action":"create"}'
curl -X POST http://localhost:3000/api/permissions -H "Authorization: Bearer TU_TOKEN" -H "Content-Type: application/json" -d '{"name":"products:read","description":"Leer productos","resource":"products","action":"read"}'
curl -X POST http://localhost:3000/api/permissions -H "Authorization: Bearer TU_TOKEN" -H "Content-Type: application/json" -d '{"name":"products:update","description":"Actualizar productos","resource":"products","action":"update"}'
curl -X POST http://localhost:3000/api/permissions -H "Authorization: Bearer TU_TOKEN" -H "Content-Type: application/json" -d '{"name":"products:delete","description":"Eliminar productos","resource":"products","action":"delete"}'

# Agregar los nuevos permisos al rol admin
curl -X POST http://localhost:3000/api/roles/1/permissions -H "Authorization: Bearer TU_TOKEN" -H "Content-Type: application/json" -d '{"permissionIds":[13,14,15,16]}'
```

## Notas Importantes

- Los IDs de permisos pueden variar según el orden de creación
- Ajusta los `permissionIds` si es necesario
- Cambia la contraseña del admin después del primer login
- En producción, usa contraseñas más seguras
- Considera crear más roles específicos según tus necesidades

