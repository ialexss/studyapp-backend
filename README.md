# 🔧 StudyApp Backend - API REST

Backend del sistema StudyApp construido con NestJS, TypeORM y MySQL.

## 🔗 Repositorios Relacionados

- **📱 Frontend**: [StudyApp Frontend](https://github.com/tu-usuario/studyapp-frontend) - Aplicación web con Next.js
- **📚 Documentación General**: [README Principal](../README.md) - Documentación completa del proyecto

> **Nota**: Este es el repositorio del backend. Para ejecutar la aplicación completa, necesitas también el frontend.

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [API Endpoints](#api-endpoints)
- [Base de Datos](#base-de-datos)
- [Autenticación](#autenticación)
- [Testing](#testing)

## ✨ Características

- ✅ **Autenticación JWT** con refresh tokens
- ✅ **Sistema de roles y permisos** granular
- ✅ **CRUD completo** para usuarios, temas y preguntas
- ✅ **Carga masiva** de preguntas vía CSV
- ✅ **Sesiones de estudio** con seguimiento
- ✅ **Estadísticas** y progreso del usuario
- ✅ **Soft delete** para datos importantes
- ✅ **Validación** automática con class-validator
- ✅ **Documentación** con Swagger
- ✅ **Seeds** para datos iniciales

## 📦 Requisitos

- Node.js >= 18.x
- npm >= 9.x
- MySQL >= 8.0

## 🚀 Instalación

```bash
# Instalar dependencias
npm install
```

## ⚙️ Configuración

### 1. Variables de Entorno

Crear archivo `.env` en la raíz del proyecto:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=tu_password
DB_DATABASE=study_app

# JWT Configuration
JWT_SECRET=tu_secret_key_super_segura_y_larga
JWT_EXPIRES_IN=7d

# Application
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3001
```

### 2. Base de Datos

```bash
# Crear base de datos
mysql -u root -p
CREATE DATABASE study_app;
exit;

# Ejecutar migraciones (si existen)
mysql -u root -p study_app < migrations/add-user-topics-questions.sql
```

### 3. Datos Iniciales (Seeds)

```bash
# Ejecutar seeds para crear datos iniciales
npm run seed
```

Esto creará:
- Roles: `superadmin`, `admin`, `user`
- Permisos básicos por recurso
- Usuario administrador por defecto
- Temas y preguntas de ejemplo

## 🏃 Ejecución

### Modo Desarrollo

```bash
npm run start:dev
```

El servidor estará disponible en `http://localhost:3000`

### Modo Producción

```bash
# Compilar
npm run build

# Ejecutar
npm run start:prod
```

### Otros Comandos

```bash
npm run start          # Modo normal
npm run lint           # Ejecutar linter
npm run format         # Formatear código
npm run test           # Tests unitarios
npm run test:e2e       # Tests E2E
npm run test:cov       # Coverage
```

## 📁 Estructura del Proyecto

```
src/
├── auth/                      # Módulo de autenticación
│   ├── decorators/           # Decoradores personalizados
│   │   ├── current-user.decorator.ts
│   │   ├── public.decorator.ts
│   │   └── roles.decorator.ts
│   ├── dto/                  # DTOs de autenticación
│   │   ├── login.dto.ts
│   │   └── register.dto.ts
│   ├── guards/               # Guards de seguridad
│   │   ├── jwt-auth.guard.ts
│   │   └── roles.guard.ts
│   ├── strategies/           # Estrategias de autenticación
│   │   └── jwt.strategy.ts
│   ├── auth.controller.ts    # Controlador de auth
│   ├── auth.service.ts       # Servicio de auth
│   └── auth.module.ts        # Módulo de auth
│
├── users/                     # Módulo de usuarios
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── entities/
│   │   └── user.entity.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
│
├── roles/                     # Módulo de roles
│   ├── dto/
│   ├── entities/
│   │   └── role.entity.ts
│   ├── roles.controller.ts
│   ├── roles.service.ts
│   └── roles.module.ts
│
├── permissions/               # Módulo de permisos
│   ├── entities/
│   │   └── permission.entity.ts
│   ├── permissions.controller.ts
│   ├── permissions.service.ts
│   └── permissions.module.ts
│
├── study/                     # Módulo de estudio
│   ├── topics/               # Gestión de temas
│   │   ├── dto/
│   │   │   ├── create-topic.dto.ts
│   │   │   └── update-topic.dto.ts
│   │   ├── entities/
│   │   │   └── topic.entity.ts
│   │   ├── topics.controller.ts
│   │   ├── topics.service.ts
│   │   └── topics.module.ts
│   │
│   ├── questions/            # Gestión de preguntas
│   │   ├── dto/
│   │   │   ├── create-question.dto.ts
│   │   │   ├── bulk-create-questions.dto.ts
│   │   │   └── bulk-question-item.dto.ts
│   │   ├── entities/
│   │   │   └── question.entity.ts
│   │   ├── questions.controller.ts
│   │   ├── questions.service.ts
│   │   └── questions.module.ts
│   │
│   ├── study-sessions/       # Sesiones de estudio
│   │   ├── dto/
│   │   ├── entities/
│   │   │   ├── study-session.entity.ts
│   │   │   └── session-answer.entity.ts
│   │   ├── study-sessions.controller.ts
│   │   ├── study-sessions.service.ts
│   │   └── study-sessions.module.ts
│   │
│   ├── user-progress/        # Progreso del usuario
│   │   ├── entities/
│   │   │   ├── user-progress.entity.ts
│   │   │   └── user-streak.entity.ts
│   │   ├── user-progress.controller.ts
│   │   ├── user-progress.service.ts
│   │   └── user-progress.module.ts
│   │
│   ├── statistics/           # Estadísticas
│   │   ├── statistics.controller.ts
│   │   ├── statistics.service.ts
│   │   └── statistics.module.ts
│   │
│   └── study.module.ts       # Módulo principal de estudio
│
├── database/                  # Configuración de base de datos
│   ├── seeds/                # Seeds para datos iniciales
│   │   ├── users.seed.ts
│   │   ├── roles.seed.ts
│   │   ├── permissions.seed.ts
│   │   ├── study-data.ts
│   │   ├── seeder.service.ts
│   │   └── seeder.module.ts
│   └── database.module.ts
│
├── app.module.ts              # Módulo principal
└── main.ts                    # Punto de entrada
```

## 🔌 API Endpoints

### Autenticación

```
POST   /auth/register          # Registrar nuevo usuario
POST   /auth/login             # Iniciar sesión
POST   /auth/logout            # Cerrar sesión
GET    /auth/profile           # Obtener perfil actual
```

### Usuarios (Requiere autenticación)

```
GET    /users                  # Listar usuarios (admin)
GET    /users/:id              # Obtener usuario por ID
POST   /users                  # Crear usuario (admin)
PATCH  /users/:id              # Actualizar usuario
DELETE /users/:id              # Eliminar usuario (admin)
PATCH  /users/:id/roles        # Actualizar roles (admin)
PATCH  /users/:id/toggle-active # Activar/desactivar (admin)
```

### Temas

```
GET    /topics                 # Listar todos los temas públicos
GET    /topics/my              # Listar mis temas
GET    /topics/:id             # Obtener tema por ID
POST   /topics                 # Crear tema
PATCH  /topics/:id             # Actualizar tema
DELETE /topics/:id             # Eliminar tema
```

### Preguntas

```
GET    /questions              # Listar preguntas
GET    /questions/my           # Listar mis preguntas
GET    /questions/:id          # Obtener pregunta por ID
GET    /questions/topic/:topicId  # Preguntas por tema
POST   /questions              # Crear pregunta
POST   /questions/bulk         # Carga masiva de preguntas
PATCH  /questions/:id          # Actualizar pregunta
DELETE /questions/:id          # Eliminar pregunta
```

### Sesiones de Estudio

```
POST   /study-sessions         # Crear sesión
GET    /study-sessions/:id     # Obtener sesión
POST   /study-sessions/:id/answers  # Agregar respuesta
PATCH  /study-sessions/:id/complete # Completar sesión
GET    /study-sessions/user/history # Historial de sesiones
```

### Progreso del Usuario

```
GET    /user-progress          # Obtener progreso general
GET    /user-progress/topic/:topicId  # Progreso por tema
POST   /user-progress/review   # Registrar revisión
GET    /user-progress/streak   # Obtener racha actual
```

### Estadísticas

```
GET    /statistics/dashboard   # Estadísticas del dashboard
GET    /statistics/topic/:topicId  # Estadísticas por tema
GET    /statistics/performance # Rendimiento general
```

### Roles y Permisos (Admin)

```
GET    /roles                  # Listar roles
POST   /roles                  # Crear rol
PATCH  /roles/:id              # Actualizar rol
DELETE /roles/:id              # Eliminar rol

GET    /permissions            # Listar permisos
POST   /permissions            # Crear permiso
```

## 🗄️ Base de Datos

### Diagrama de Entidades

```
users ──┬── user_roles ──── roles ──┬── role_permissions ──── permissions
        │                           │
        ├── topics ──── questions   │
        │                           │
        ├── study_sessions          │
        │   └── session_answers     │
        │                           │
        ├── user_progress           │
        └── user_streaks            │
```

### Entidades Principales

#### User
```typescript
{
  id: number
  email: string (unique)
  firstName: string
  lastName: string
  password: string (encrypted)
  isActive: boolean
  roles: Role[]
  createdAt: Date
  updatedAt: Date
  lastLogin: Date
}
```

#### Topic
```typescript
{
  id: number
  name: string
  description: string
  icon: string
  color: string
  userId: number (owner)
  isPublic: boolean
  isActive: boolean
  questions: Question[]
}
```

#### Question
```typescript
{
  id: number
  topicId: number
  userId: number (owner)
  question: string
  answer: string
  keyPoints: string[]
  difficulty: 'easy' | 'medium' | 'hard'
  tags: string[]
  isQuickReview: boolean
  order: number
}
```

## 🔐 Autenticación y Autorización

### JWT Token

El sistema usa JWT para autenticación. El token se incluye en el header:

```
Authorization: Bearer <token>
```

### Guards

#### JwtAuthGuard
Protege rutas que requieren autenticación.

```typescript
@UseGuards(JwtAuthGuard)
@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}
```

#### RolesGuard
Protege rutas por rol.

```typescript
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('users')
getAllUsers() {
  // Solo admins
}
```

### Decoradores Personalizados

```typescript
@Public()              // Ruta pública (sin autenticación)
@Roles('admin')        // Requiere rol específico
@CurrentUser()         // Inyecta usuario actual
```

## 🧪 Testing

### Tests Unitarios

```bash
npm run test
```

### Tests E2E

```bash
npm run test:e2e
```

### Coverage

```bash
npm run test:cov
```

## 📚 Documentación API (Swagger)

Una vez iniciado el servidor, accede a:

```
http://localhost:3000/api
```

Aquí encontrarás la documentación interactiva de todos los endpoints.

## 🔧 Configuración Adicional

### CORS

Configurado en `main.ts`:

```typescript
app.enableCors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3001',
  credentials: true,
});
```

### Validación Global

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

### Serialización

Las contraseñas se excluyen automáticamente usando `class-transformer`.

## 🐛 Troubleshooting

### Error de conexión a MySQL

```bash
# Verificar que MySQL esté corriendo
mysql -u root -p

# Verificar credenciales en .env
DB_USERNAME=root
DB_PASSWORD=tu_password
```

### Error de JWT

```bash
# Verificar que JWT_SECRET esté configurado
JWT_SECRET=tu_secret_key_larga
```

### Puerto en uso

```bash
# Cambiar puerto en .env
PORT=3001
```

## 📝 Notas de Desarrollo

- Usar DTOs para validación de entrada
- Implementar soft delete para datos importantes
- Usar transacciones para operaciones críticas
- Documentar endpoints con decoradores Swagger
- Seguir convenciones de NestJS

## 🤝 Contribuir

1. Crear rama feature
2. Implementar cambios
3. Escribir tests
4. Crear PR

---

Desarrollado con NestJS ❤️
