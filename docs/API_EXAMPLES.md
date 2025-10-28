# Ejemplos de Uso de la API

## Configuración Inicial

Asegúrate de que la aplicación esté corriendo:
```bash
npm run start:dev
```

La API estará disponible en: `http://localhost:3000/api`

## 1. Crear Permisos

### Crear permiso para crear usuarios
```bash
curl -X POST http://localhost:3000/api/permissions \
  -H "Content-Type: application/json" \
  -d '{
    "name": "users:create",
    "description": "Crear usuarios",
    "resource": "users",
    "action": "create"
  }'
```

### Crear permiso para leer usuarios
```bash
curl -X POST http://localhost:3000/api/permissions \
  -H "Content-Type: application/json" \
  -d '{
    "name": "users:read",
    "description": "Leer usuarios",
    "resource": "users",
    "action": "read"
  }'
```

### Crear permiso para actualizar usuarios
```bash
curl -X POST http://localhost:3000/api/permissions \
  -H "Content-Type: application/json" \
  -d '{
    "name": "users:update",
    "description": "Actualizar usuarios",
    "resource": "users",
    "action": "update"
  }'
```

### Crear permiso para eliminar usuarios
```bash
curl -X POST http://localhost:3000/api/permissions \
  -H "Content-Type: application/json" \
  -d '{
    "name": "users:delete",
    "description": "Eliminar usuarios",
    "resource": "users",
    "action": "delete"
  }'
```

### Listar todos los permisos
```bash
curl -X GET http://localhost:3000/api/permissions
```

### Listar solo permisos activos
```bash
curl -X GET "http://localhost:3000/api/permissions?active=true"
```

## 2. Crear Roles

### Crear rol de Administrador con todos los permisos
```bash
curl -X POST http://localhost:3000/api/roles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "admin",
    "description": "Administrador del sistema con todos los permisos",
    "permissionIds": [1, 2, 3, 4]
  }'
```

### Crear rol de Usuario con permisos limitados
```bash
curl -X POST http://localhost:3000/api/roles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "user",
    "description": "Usuario regular con permisos básicos",
    "permissionIds": [2]
  }'
```

### Crear rol de Moderador
```bash
curl -X POST http://localhost:3000/api/roles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "moderator",
    "description": "Moderador con permisos de lectura y actualización",
    "permissionIds": [2, 3]
  }'
```

### Listar todos los roles
```bash
curl -X GET http://localhost:3000/api/roles
```

### Obtener un rol específico con sus permisos
```bash
curl -X GET http://localhost:3000/api/roles/1
```

### Agregar permisos a un rol existente
```bash
curl -X POST http://localhost:3000/api/roles/2/permissions \
  -H "Content-Type: application/json" \
  -d '{
    "permissionIds": [3, 4]
  }'
```

### Remover permisos de un rol
```bash
curl -X DELETE http://localhost:3000/api/roles/2/permissions \
  -H "Content-Type: application/json" \
  -d '{
    "permissionIds": [4]
  }'
```

## 3. Autenticación

### Registrar un nuevo usuario (Admin)
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "firstName": "Admin",
    "lastName": "User",
    "roleIds": [1]
  }'
```

**Respuesta**:
```json
{
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "firstName": "Admin",
    "lastName": "User",
    "roles": [...]
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Registrar usuario regular
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "user123",
    "firstName": "Regular",
    "lastName": "User",
    "roleIds": [2]
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

**Guarda el access_token de la respuesta para usarlo en las siguientes peticiones**

### Obtener perfil del usuario autenticado
```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

### Refrescar token
```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

## 4. Gestión de Usuarios (Requiere Autenticación)

**Nota**: Reemplaza `TU_ACCESS_TOKEN` con el token obtenido en el login.

### Crear un nuevo usuario
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN" \
  -d '{
    "email": "newuser@example.com",
    "password": "password123",
    "firstName": "New",
    "lastName": "User",
    "roleIds": [2]
  }'
```

### Listar todos los usuarios
```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

### Listar solo usuarios activos
```bash
curl -X GET "http://localhost:3000/api/users?active=true" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

### Obtener un usuario específico
```bash
curl -X GET http://localhost:3000/api/users/1 \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

### Obtener permisos de un usuario
```bash
curl -X GET http://localhost:3000/api/users/1/permissions \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

### Actualizar un usuario
```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN" \
  -d '{
    "firstName": "Updated",
    "lastName": "Name"
  }'
```

### Cambiar contraseña de usuario
```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN" \
  -d '{
    "password": "newpassword123"
  }'
```

### Asignar roles a un usuario
```bash
curl -X POST http://localhost:3000/api/users/1/roles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN" \
  -d '{
    "roleIds": [3]
  }'
```

### Remover roles de un usuario
```bash
curl -X DELETE http://localhost:3000/api/users/1/roles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN" \
  -d '{
    "roleIds": [3]
  }'
```

### Desactivar un usuario
```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_ACCESS_TOKEN" \
  -d '{
    "isActive": false
  }'
```

### Eliminar un usuario
```bash
curl -X DELETE http://localhost:3000/api/users/1 \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

## 5. Uso de Guards en Controladores

### Ejemplo: Proteger endpoint con roles específicos

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  
  @Roles('admin')
  @Get('dashboard')
  getDashboard() {
    return { message: 'Solo administradores pueden ver esto' };
  }
  
  @Roles('admin', 'moderator')
  @Get('reports')
  getReports() {
    return { message: 'Administradores y moderadores pueden ver esto' };
  }
}
```

### Ejemplo: Proteger endpoint con permisos específicos

```typescript
import { Controller, Delete, UseGuards, Param } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@Controller('products')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ProductsController {
  
  @Permissions('products:delete')
  @Delete(':id')
  remove(@Param('id') id: number) {
    return { message: 'Solo usuarios con permiso products:delete pueden hacer esto' };
  }
  
  @Permissions('products:create', 'products:update')
  @Post()
  create() {
    return { message: 'Requiere ambos permisos: products:create Y products:update' };
  }
}
```

### Ejemplo: Endpoint público (sin autenticación)

```typescript
import { Controller, Get } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator';

@Controller('public')
export class PublicController {
  
  @Public()
  @Get('info')
  getPublicInfo() {
    return { message: 'Este endpoint es público, no requiere autenticación' };
  }
}
```

### Ejemplo: Obtener usuario actual

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('my')
@UseGuards(JwtAuthGuard)
export class MyController {
  
  @Get('profile')
  getMyProfile(@CurrentUser() user: any) {
    return {
      id: user.id,
      email: user.email,
      roles: user.roles,
      permissions: user.permissions
    };
  }
}
```

## 6. Testing con Postman

### Configuración de Environment Variables en Postman

1. Crea un nuevo Environment en Postman
2. Agrega las siguientes variables:
   - `base_url`: `http://localhost:3000/api`
   - `access_token`: (se actualizará automáticamente)

### Script para guardar token automáticamente

En la pestaña "Tests" de la request de login, agrega:

```javascript
var jsonData = pm.response.json();
pm.environment.set("access_token", jsonData.access_token);
```

### Usar el token en las requests

En el Header de las requests protegidas:
```
Authorization: Bearer {{access_token}}
```

## 7. Flujo Completo de Ejemplo

```bash
# 1. Crear permisos básicos
curl -X POST http://localhost:3000/api/permissions \
  -H "Content-Type: application/json" \
  -d '{"name": "users:read", "description": "Leer usuarios", "resource": "users", "action": "read"}'

curl -X POST http://localhost:3000/api/permissions \
  -H "Content-Type: application/json" \
  -d '{"name": "users:write", "description": "Escribir usuarios", "resource": "users", "action": "write"}'

# 2. Crear rol admin con todos los permisos
curl -X POST http://localhost:3000/api/roles \
  -H "Content-Type: application/json" \
  -d '{"name": "admin", "description": "Administrador", "permissionIds": [1, 2]}'

# 3. Registrar usuario admin
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@test.com", "password": "admin123", "firstName": "Admin", "lastName": "Test", "roleIds": [1]}'

# 4. Login (guarda el token de la respuesta)
TOKEN=$(curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@test.com", "password": "admin123"}' \
  | jq -r '.access_token')

# 5. Usar el token para acceder a recursos protegidos
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer $TOKEN"

# 6. Ver perfil
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer $TOKEN"
```

## Notas Importantes

1. **Todos los endpoints excepto `/api/auth/register` y `/api/auth/login` requieren autenticación por defecto**
2. **Los passwords se hashean automáticamente con bcrypt**
3. **Los tokens JWT expiran en 1 día por defecto**
4. **Los campos `isActive` permiten soft-delete de registros**
5. **Las validaciones se aplican automáticamente a todos los DTOs**
6. **Los endpoints retornan errores HTTP apropiados (400, 401, 403, 404, 409)**

