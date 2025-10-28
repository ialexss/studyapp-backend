# API de Gestión Comercial - Sistema de Autenticación y Autorización

API REST desarrollada con NestJS que implementa un sistema completo de autenticación con JWT y autorización basada en roles y permisos dinámicos.

## 🚀 Características Principales

- ✅ **Autenticación JWT**: Sistema completo de login y registro con tokens JWT
- ✅ **Roles Dinámicos**: Gestión de roles desde la base de datos
- ✅ **Permisos Dinámicos**: Sistema de permisos granular basado en recursos y acciones
- ✅ **Guards Reutilizables**: JwtAuthGuard, RolesGuard y PermissionsGuard
- ✅ **Decoradores Personalizados**: @Public(), @Roles(), @Permissions(), @CurrentUser()
- ✅ **Validación Automática**: Validación de DTOs con class-validator
- ✅ **Hash de Contraseñas**: Bcrypt para seguridad de passwords
- ✅ **TypeORM**: ORM para gestión de base de datos MySQL
- ✅ **Arquitectura Modular**: Separación de responsabilidades (SRP)
- ✅ **Documentación Swagger**: API completamente documentada con OpenAPI 3.0

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- MySQL (v8 o superior)
- Docker y Docker Compose (opcional)

## 🛠️ Instalación

### 1. Clonar el repositorio e instalar dependencias

```bash
npm install
```

### 2. Configurar la base de datos

#### Opción A: Usando Docker Compose (Recomendado)

```bash
docker-compose up -d
```

Esto iniciará un contenedor MySQL con la configuración necesaria.

#### Opción B: MySQL Local

Crea una base de datos MySQL con las siguientes credenciales (o ajusta según tu configuración):

```sql
CREATE DATABASE db_gest_com;
CREATE USER 'user_gest_com'@'localhost' IDENTIFIED BY 'root';
GRANT ALL PRIVILEGES ON db_gest_com.* TO 'user_gest_com'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Configurar variables de entorno (Opcional)

Crea un archivo `.env` en la raíz del proyecto:

```env
# Base de datos
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3307
DB_USERNAME=user_gest_com
DB_PASSWORD=root
DB_DATABASE=db_gest_com

# JWT
JWT_SECRET=tu-secret-key-super-seguro
JWT_EXPIRES_IN=1d

# Puerto
PORT=3000
```

**Nota**: Por defecto, la aplicación ya tiene estos valores configurados en `app.module.ts`.

## 🚀 Ejecución

### Cargar Datos Iniciales (Seeds)

```bash
npm run seed
```

Esto creará:
- 12 permisos básicos
- 3 roles (admin, moderator, user)
- 3 usuarios de prueba

**Credenciales de prueba**:
- Admin: `admin@sistema.com` / `Admin123!`
- Moderator: `moderator@sistema.com` / `Moderator123!`
- User: `user@sistema.com` / `User123!`

### Modo Desarrollo

```bash
npm run start:dev
```

La API estará disponible en: `http://localhost:3000/api`

**Documentación Swagger**: `http://localhost:3000/api/docs`

### Modo Producción

```bash
# Compilar
npm run build

# Ejecutar
npm run start:prod
```

## 📁 Estructura del Proyecto

```
src/
├── auth/                    # Módulo de autenticación
│   ├── decorators/         # Decoradores personalizados
│   ├── dto/                # DTOs de auth
│   ├── guards/             # Guards de autenticación
│   ├── strategies/         # JWT Strategy
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
│
├── users/                   # Módulo de usuarios
│   ├── dto/
│   ├── entities/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
│
├── roles/                   # Módulo de roles
│   ├── dto/
│   ├── entities/
│   ├── roles.controller.ts
│   ├── roles.service.ts
│   └── roles.module.ts
│
├── permissions/             # Módulo de permisos
│   ├── dto/
│   ├── entities/
│   ├── permissions.controller.ts
│   ├── permissions.service.ts
│   └── permissions.module.ts
│
├── app.module.ts           # Módulo principal
└── main.ts                 # Punto de entrada
```

## 📚 Endpoints Disponibles

### Autenticación (`/api/auth`)

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/register` | Registrar nuevo usuario | No |
| POST | `/login` | Iniciar sesión | No |
| GET | `/profile` | Obtener perfil del usuario | Sí |
| POST | `/refresh` | Refrescar token JWT | Sí |

### Usuarios (`/api/users`)

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/` | Crear usuario | Sí |
| GET | `/` | Listar usuarios | Sí |
| GET | `/:id` | Obtener usuario | Sí |
| GET | `/:id/permissions` | Obtener permisos del usuario | Sí |
| PATCH | `/:id` | Actualizar usuario | Sí |
| DELETE | `/:id` | Eliminar usuario | Sí |
| POST | `/:id/roles` | Asignar roles | Sí |
| DELETE | `/:id/roles` | Remover roles | Sí |

### Roles (`/api/roles`)

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/` | Crear rol | Sí |
| GET | `/` | Listar roles | Sí |
| GET | `/:id` | Obtener rol | Sí |
| PATCH | `/:id` | Actualizar rol | Sí |
| DELETE | `/:id` | Eliminar rol | Sí |
| POST | `/:id/permissions` | Asignar permisos | Sí |
| DELETE | `/:id/permissions` | Remover permisos | Sí |

### Permisos (`/api/permissions`)

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/` | Crear permiso | Sí |
| GET | `/` | Listar permisos | Sí |
| GET | `/search` | Buscar por recurso/acción | Sí |
| GET | `/:id` | Obtener permiso | Sí |
| PATCH | `/:id` | Actualizar permiso | Sí |
| DELETE | `/:id` | Eliminar permiso | Sí |

## 🔐 Ejemplo de Uso Rápido

### 1. Crear Permisos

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

### 2. Crear Rol con Permisos

```bash
curl -X POST http://localhost:3000/api/roles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "admin",
    "description": "Administrador",
    "permissionIds": [1, 2, 3, 4]
  }'
```

### 3. Registrar Usuario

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

### 4. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

**Respuesta**:
```json
{
  "user": { ... },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 5. Acceder a Recursos Protegidos

```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer TU_ACCESS_TOKEN"
```

## 🛡️ Uso de Guards en tu Código

### Proteger con Roles

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import { Roles } from './auth/decorators/roles.decorator';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  
  @Roles('admin')
  @Get('dashboard')
  getDashboard() {
    return { message: 'Solo administradores' };
  }
}
```

### Proteger con Permisos

```typescript
import { Controller, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { PermissionsGuard } from './auth/guards/permissions.guard';
import { Permissions } from './auth/decorators/permissions.decorator';

@Controller('products')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ProductsController {
  
  @Permissions('products:delete')
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(id);
  }
}
```

### Endpoint Público

```typescript
import { Controller, Get } from '@nestjs/common';
import { Public } from './auth/decorators/public.decorator';

@Controller('public')
export class PublicController {
  
  @Public()
  @Get('info')
  getInfo() {
    return { message: 'Endpoint público' };
  }
}
```

## 📖 Documentación Adicional

- **[SEEDS.md](./docs/SEEDS.md)**: 🌱 Guía de seeds (datos iniciales automatizados)
- **[SWAGGER.md](./docs/SWAGGER.md)**: Guía completa de uso de Swagger/OpenAPI
- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)**: Documentación detallada de la arquitectura
- **[API_EXAMPLES.md](./docs/API_EXAMPLES.md)**: Ejemplos completos de uso de la API
- **[SETUP_INICIAL.md](./docs/SETUP_INICIAL.md)**: Guía de configuración inicial manual
- **[CONFIGURACION.md](./docs/CONFIGURACION.md)**: Guía completa de configuración de entorno

### 🎯 Acceso Rápido

- **Documentación Interactiva**: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
- **OpenAPI JSON**: [http://localhost:3000/api/docs-json](http://localhost:3000/api/docs-json)

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🏗️ Tecnologías Utilizadas

- **NestJS**: Framework principal
- **TypeORM**: ORM para base de datos
- **MySQL**: Base de datos relacional
- **JWT**: Autenticación con tokens
- **Passport**: Estrategias de autenticación
- **Bcrypt**: Hash de contraseñas
- **Class Validator**: Validación de DTOs
- **Class Transformer**: Transformación de objetos

## 🤝 Buenas Prácticas Implementadas

- ✅ **Single Responsibility Principle (SRP)**
- ✅ **Dependency Injection**
- ✅ **DTOs con validación**
- ✅ **Guards reutilizables**
- ✅ **Decoradores personalizados**
- ✅ **Manejo de errores HTTP**
- ✅ **Seguridad de contraseñas**
- ✅ **Arquitectura modular**

## 📝 Licencia

Este proyecto está bajo la licencia UNLICENSED.

## 👤 Autor

@ialexss

---

Para más información, consulta la [documentación completa](./docs/ARCHITECTURE.md) o los [ejemplos de API](./docs/API_EXAMPLES.md).
