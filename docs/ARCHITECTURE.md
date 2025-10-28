# Arquitectura del Sistema de Autenticación y Autorización

## Estructura de Módulos

Este proyecto sigue el principio de **Single Responsibility** (SRP), donde cada módulo tiene una responsabilidad única y bien definida.

### Módulos Principales

#### 1. **PermissionsModule** (`src/permissions/`)
- **Responsabilidad**: Gestión de permisos del sistema
- **Entidad**: `Permission`
- **Características**:
  - CRUD completo de permisos
  - Permisos basados en recurso y acción
  - Activación/desactivación de permisos
  - Búsqueda por recurso y acción

#### 2. **RolesModule** (`src/roles/`)
- **Responsabilidad**: Gestión de roles del sistema
- **Entidad**: `Role`
- **Características**:
  - CRUD completo de roles
  - Asignación dinámica de permisos a roles
  - Roles activos/inactivos
  - Agregar/remover permisos de roles

#### 3. **UsersModule** (`src/users/`)
- **Responsabilidad**: Gestión de usuarios
- **Entidad**: `User`
- **Características**:
  - CRUD completo de usuarios
  - Asignación de roles a usuarios
  - Hash de contraseñas con bcrypt
  - Verificación de permisos y roles
  - Registro de último login

#### 4. **AuthModule** (`src/auth/`)
- **Responsabilidad**: Autenticación y autorización
- **Características**:
  - Login con JWT
  - Registro de usuarios
  - Validación de tokens
  - Refresh de tokens
  - Guards de autorización

## Sistema de Autenticación (JWT)

### Flujo de Autenticación

1. **Registro**: `POST /api/auth/register`
   - El usuario se registra con email, password, nombre y apellido
   - Se puede asignar roles en el registro
   - Retorna el usuario creado y un JWT token

2. **Login**: `POST /api/auth/login`
   - El usuario envía email y password
   - Se valida contra la base de datos
   - Se actualiza el campo `lastLogin`
   - Retorna el usuario con roles/permisos y un JWT token

3. **Perfil**: `GET /api/auth/profile`
   - Requiere autenticación (JWT token)
   - Retorna información completa del usuario autenticado

4. **Refresh Token**: `POST /api/auth/refresh`
   - Requiere autenticación (JWT token)
   - Genera un nuevo token JWT

### JWT Strategy

- **Archivo**: `src/auth/strategies/jwt.strategy.ts`
- **Validación**: Extrae el token del header `Authorization: Bearer <token>`
- **Payload**: Contiene `sub` (userId) y `email`
- **Retorna**: Objeto user con roles y permisos

## Sistema de Autorización

### Guards Implementados

#### 1. **JwtAuthGuard**
- **Archivo**: `src/auth/guards/jwt-auth.guard.ts`
- **Función**: Valida que el usuario esté autenticado
- **Aplicación**: Global (todos los endpoints requieren autenticación por defecto)
- **Excepciones**: Rutas marcadas con `@Public()`

#### 2. **RolesGuard**
- **Archivo**: `src/auth/guards/roles.guard.ts`
- **Función**: Valida que el usuario tenga uno de los roles requeridos
- **Uso**: `@Roles('admin', 'moderator')`
- **Lógica**: OR (el usuario necesita al menos uno de los roles)

#### 3. **PermissionsGuard**
- **Archivo**: `src/auth/guards/permissions.guard.ts`
- **Función**: Valida que el usuario tenga todos los permisos requeridos
- **Uso**: `@Permissions('users:create', 'users:update')`
- **Lógica**: AND (el usuario necesita todos los permisos)

### Decoradores Personalizados

#### 1. **@Public()**
- **Archivo**: `src/auth/decorators/public.decorator.ts`
- **Función**: Marca un endpoint como público (sin autenticación)
- **Ejemplo**:
```typescript
@Public()
@Post('login')
login(@Body() loginDto: LoginDto) {
  return this.authService.login(loginDto);
}
```

#### 2. **@Roles(...roles: string[])**
- **Archivo**: `src/auth/decorators/roles.decorator.ts`
- **Función**: Define roles requeridos para acceder al endpoint
- **Ejemplo**:
```typescript
@Roles('admin', 'manager')
@Get('sensitive-data')
getSensitiveData() {
  return this.service.getSensitiveData();
}
```

#### 3. **@Permissions(...permissions: string[])**
- **Archivo**: `src/auth/decorators/permissions.decorator.ts`
- **Función**: Define permisos requeridos para acceder al endpoint
- **Ejemplo**:
```typescript
@Permissions('users:delete')
@Delete(':id')
remove(@Param('id') id: number) {
  return this.usersService.remove(id);
}
```

#### 4. **@CurrentUser()**
- **Archivo**: `src/auth/decorators/current-user.decorator.ts`
- **Función**: Inyecta el usuario autenticado en el parámetro
- **Ejemplo**:
```typescript
@Get('profile')
getProfile(@CurrentUser() user: any) {
  return user;
}
```

## Modelo de Datos

### Relaciones

```
User ←→ Role ←→ Permission
```

- **User ↔ Role**: Many-to-Many (un usuario puede tener múltiples roles)
- **Role ↔ Permission**: Many-to-Many (un rol puede tener múltiples permisos)
- Los permisos se heredan transitivamente: User → Roles → Permissions

### Entidades

#### User
```typescript
{
  id: number
  email: string (unique)
  firstName: string
  lastName: string
  password: string (hashed)
  isActive: boolean
  roles: Role[]
  lastLogin: Date
  createdAt: Date
  updatedAt: Date
}
```

#### Role
```typescript
{
  id: number
  name: string (unique)
  description: string
  isActive: boolean
  permissions: Permission[]
  users: User[]
  createdAt: Date
  updatedAt: Date
}
```

#### Permission
```typescript
{
  id: number
  name: string (unique)
  description: string
  resource: string (ej: 'users', 'products')
  action: string (ej: 'create', 'read', 'update', 'delete')
  isActive: boolean
  roles: Role[]
  createdAt: Date
  updatedAt: Date
}
```

## Endpoints Disponibles

### Auth (`/api/auth`)
- `POST /register` - Registro de usuario
- `POST /login` - Login
- `GET /profile` - Obtener perfil (requiere autenticación)
- `POST /refresh` - Refrescar token (requiere autenticación)

### Users (`/api/users`)
- `POST /` - Crear usuario
- `GET /` - Listar usuarios
- `GET /:id` - Obtener usuario
- `GET /:id/permissions` - Obtener permisos del usuario
- `PATCH /:id` - Actualizar usuario
- `DELETE /:id` - Eliminar usuario
- `POST /:id/roles` - Asignar roles a usuario
- `DELETE /:id/roles` - Remover roles de usuario

### Roles (`/api/roles`)
- `POST /` - Crear rol
- `GET /` - Listar roles
- `GET /:id` - Obtener rol
- `PATCH /:id` - Actualizar rol
- `DELETE /:id` - Eliminar rol
- `POST /:id/permissions` - Asignar permisos a rol
- `DELETE /:id/permissions` - Remover permisos de rol

### Permissions (`/api/permissions`)
- `POST /` - Crear permiso
- `GET /` - Listar permisos
- `GET /search?resource=X&action=Y` - Buscar permisos
- `GET /:id` - Obtener permiso
- `PATCH /:id` - Actualizar permiso
- `DELETE /:id` - Eliminar permiso

## Ejemplo de Uso

### 1. Crear Permisos
```bash
POST /api/permissions
{
  "name": "users:create",
  "description": "Crear usuarios",
  "resource": "users",
  "action": "create"
}
```

### 2. Crear Rol con Permisos
```bash
POST /api/roles
{
  "name": "admin",
  "description": "Administrador del sistema",
  "permissionIds": [1, 2, 3, 4]
}
```

### 3. Registrar Usuario con Rol
```bash
POST /api/auth/register
{
  "email": "admin@example.com",
  "password": "secure123",
  "firstName": "Admin",
  "lastName": "User",
  "roleIds": [1]
}
```

### 4. Login
```bash
POST /api/auth/login
{
  "email": "admin@example.com",
  "password": "secure123"
}

Response:
{
  "user": { ... },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 5. Usar Token en Requests
```bash
GET /api/users
Headers:
  Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Buenas Prácticas Implementadas

1. **Single Responsibility Principle**: Cada módulo tiene una responsabilidad única
2. **Dependency Injection**: Uso de DI de NestJS para todas las dependencias
3. **DTOs con Validación**: Validación automática de datos de entrada
4. **Password Hashing**: Uso de bcrypt para passwords
5. **JWT Tokens**: Autenticación stateless con JWT
6. **Guards Reutilizables**: Guards genéricos y componibles
7. **Decoradores Personalizados**: Abstracción de metadatos
8. **TypeORM Relations**: Eager y Lazy loading según necesidad
9. **Soft Deletes**: Campo `isActive` en lugar de borrado físico
10. **Error Handling**: Excepciones HTTP apropiadas

