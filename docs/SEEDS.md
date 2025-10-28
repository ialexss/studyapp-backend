# 🌱 Guía de Seeds (Datos Iniciales)

Los seeds son datos iniciales que se insertan en la base de datos para configurar el sistema rápidamente.

## 📦 ¿Qué se Crea con los Seeds?

### 1. **12 Permisos Básicos**
| Permiso | Recurso | Acción | Descripción |
|---------|---------|--------|-------------|
| `users:create` | users | create | Crear usuarios |
| `users:read` | users | read | Leer usuarios |
| `users:update` | users | update | Actualizar usuarios |
| `users:delete` | users | delete | Eliminar usuarios |
| `roles:create` | roles | create | Crear roles |
| `roles:read` | roles | read | Leer roles |
| `roles:update` | roles | update | Actualizar roles |
| `roles:delete` | roles | delete | Eliminar roles |
| `permissions:create` | permissions | create | Crear permisos |
| `permissions:read` | permissions | read | Leer permisos |
| `permissions:update` | permissions | update | Actualizar permisos |
| `permissions:delete` | permissions | delete | Eliminar permisos |

### 2. **3 Roles con Permisos Asignados**

#### 👑 Admin (Administrador Total)
- **Descripción**: Administrador del sistema con acceso total
- **Permisos**: Todos (12 permisos)
- **Uso**: Para administradores del sistema

#### 🛡️ Moderator (Moderador)
- **Descripción**: Moderador con permisos de lectura y actualización
- **Permisos**: 6 permisos (read y update de users, roles, permissions)
- **Uso**: Para moderadores o supervisores

#### 👤 User (Usuario Regular)
- **Descripción**: Usuario regular con permisos de solo lectura
- **Permisos**: 3 permisos (solo read de users, roles, permissions)
- **Uso**: Para usuarios finales

### 3. **3 Usuarios de Prueba**

| Email | Password | Nombre | Roles |
|-------|----------|--------|-------|
| `admin@sistema.com` | `Admin123!` | Super Admin | admin |
| `moderator@sistema.com` | `Moderator123!` | Moderador Sistema | moderator |
| `user@sistema.com` | `User123!` | Usuario Regular | user |

## 🚀 Comandos Disponibles

### Insertar Seeds (Modo Seguro)
```bash
npm run seed
```
- ✅ Solo inserta datos que **no existen**
- ✅ No sobrescribe datos existentes
- ✅ Puedes ejecutarlo múltiples veces sin problemas
- ✅ Muestra log de qué se creó y qué ya existía

**Salida esperada**:
```
🌱 Iniciando seeding de la base de datos...
📋 Seeding permisos...
  ✓ Permiso creado: users:create
  ✓ Permiso creado: users:read
  ...
✅ 12 permisos procesados
👥 Seeding roles...
  ✓ Rol creado: admin (12 permisos)
  ...
✅ 3 roles procesados
👤 Seeding usuarios...
  ✓ Usuario creado: admin@sistema.com (1 roles)
  ...
✅ 3 usuarios procesados
✅ Seeding completado exitosamente!
```

### Limpiar Base de Datos
```bash
npm run seed:clear
```
- ⚠️ **PELIGRO**: Elimina TODOS los usuarios, roles y permisos
- ⚠️ No pide confirmación
- ⚠️ Usar solo en desarrollo

### Resetear Base de Datos
```bash
npm run seed:reset
```
- ⚠️ **PELIGRO**: Limpia todo y vuelve a insertar los seeds
- ⚠️ Equivalente a: `seed:clear` + `seed`
- ⚠️ Usar solo en desarrollo

## 📝 Uso Recomendado

### Primera Vez (Instalación Inicial)
```bash
# 1. Iniciar base de datos
docker-compose up -d

# 2. Ejecutar seeds
npm run seed

# 3. Verificar en Swagger
# http://localhost:3000/api/docs
# Login con admin@sistema.com / Admin123!
```

### Durante Desarrollo
```bash
# Si necesitas resetear todo y empezar de cero
npm run seed:reset

# Si solo quieres agregar datos faltantes
npm run seed
```

### En Producción
⚠️ **NO usar `seed:reset` o `seed:clear` en producción**

Opciones recomendadas:
1. Ejecutar `npm run seed` solo la primera vez
2. Crear un script de migración específico
3. Insertar datos manualmente vía API

## 🔧 Personalizar los Seeds

### Agregar Más Permisos

Edita: `src/database/seeds/permissions.seed.ts`

```typescript
export const permissionsSeed = [
  // ... permisos existentes
  {
    name: 'products:create',
    description: 'Crear productos',
    resource: 'products',
    action: 'create',
  },
];
```

### Agregar Más Roles

Edita: `src/database/seeds/roles.seed.ts`

```typescript
export const rolesSeed = [
  // ... roles existentes
  {
    name: 'sales',
    description: 'Rol de ventas',
    permissions: ['products:read', 'products:create'],
  },
];
```

### Agregar Más Usuarios

Edita: `src/database/seeds/users.seed.ts`

```typescript
export const usersSeed = [
  // ... usuarios existentes
  {
    email: 'sales@sistema.com',
    password: 'Sales123!',
    firstName: 'Usuario',
    lastName: 'Ventas',
    roles: ['sales'],
  },
];
```

## 🔍 Verificar Datos Insertados

### Opción 1: Swagger UI
```bash
# 1. Abrir Swagger
http://localhost:3000/api/docs

# 2. Login con admin
POST /auth/login
{
  "email": "admin@sistema.com",
  "password": "Admin123!"
}

# 3. Autorizar con el token

# 4. Explorar
GET /permissions  # Ver todos los permisos
GET /roles        # Ver todos los roles
GET /users        # Ver todos los usuarios
```

### Opción 2: Directo en MySQL
```bash
# Conectar a la base de datos
docker exec -it api-gest-com-mysql-1 mysql -u user_gest_com -p

# Consultas
USE db_gest_com;
SELECT * FROM permissions;
SELECT * FROM roles;
SELECT * FROM users;
```

### Opción 3: Cliente REST (curl)
```bash
# 1. Login
TOKEN=$(curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sistema.com","password":"Admin123!"}' \
  | jq -r '.access_token')

# 2. Ver permisos
curl http://localhost:3000/api/permissions \
  -H "Authorization: Bearer $TOKEN" | jq

# 3. Ver roles
curl http://localhost:3000/api/roles \
  -H "Authorization: Bearer $TOKEN" | jq

# 4. Ver usuarios
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer $TOKEN" | jq
```

## ⚡ Flujo Rápido de Desarrollo

```bash
# Día 1: Primera vez
npm run seed

# Día 2-N: Si la base está "sucia"
npm run seed:reset

# Antes de probar algo específico
npm run seed  # Solo agrega lo que falta
```

## 🐛 Troubleshooting

### Error: "Cannot find module"
```bash
# Asegúrate de haber compilado
npm run build
npm run seed
```

### Error: "Connection refused"
```bash
# Verifica que MySQL esté corriendo
docker-compose ps

# Si no está corriendo
docker-compose up -d

# Espera unos segundos y vuelve a intentar
npm run seed
```

### Error: "Duplicate entry"
Esto es normal si ya existen los datos. El seed mostrará:
```
- Permiso ya existe: users:create
- Rol ya existe: admin
- Usuario ya existe: admin@sistema.com
```

Si quieres recrearlos:
```bash
npm run seed:reset
```

### Los seeds no se ejecutan
```bash
# Verificar que el archivo existe
ls -la src/database/seeds/

# Verificar que está compilado
ls -la dist/database/seeds/

# Recompilar
npm run build
npm run seed
```

## 📊 Estructura de Archivos Seeds

```
src/database/seeds/
├── permissions.seed.ts     # Definición de permisos
├── roles.seed.ts           # Definición de roles
├── users.seed.ts           # Definición de usuarios
├── seeder.service.ts       # Lógica de inserción
├── seeder.module.ts        # Módulo de NestJS
└── seed.ts                 # Punto de entrada CLI
```

## 🔐 Seguridad

### ⚠️ Cambiar Contraseñas en Producción
Las contraseñas en los seeds son para **desarrollo únicamente**:
- `Admin123!`
- `Moderator123!`
- `User123!`

**En producción**:
1. No uses estos seeds directamente
2. Crea usuarios con contraseñas seguras
3. Usa variables de entorno para las credenciales
4. Implementa 2FA si es posible

### 🔒 Proteger Seeds en Producción
```typescript
// src/database/seeds/seed.ts
if (process.env.NODE_ENV === 'production') {
  console.error('❌ Seeds no permitidos en producción');
  process.exit(1);
}
```

## 🚀 Alternativas a Seeds

Si los seeds no son suficientes:

### Migrations (Recomendado para Producción)
```bash
# TypeORM migrations
npm run migration:generate
npm run migration:run
```

### Scripts SQL
```sql
-- seeds.sql
INSERT INTO permissions (name, resource, action) VALUES
  ('users:create', 'users', 'create'),
  ('users:read', 'users', 'read');
```

### API Endpoint (Para Admin)
Crear un endpoint protegido que ejecute los seeds:
```typescript
@Post('admin/seed')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
async seed() {
  return this.seederService.seed();
}
```

## 📚 Recursos Adicionales

- [TypeORM Migrations](https://typeorm.io/migrations)
- [NestJS Database](https://docs.nestjs.com/techniques/database)
- [SETUP_INICIAL.md](./SETUP_INICIAL.md) - Configuración manual paso a paso

---

**💡 Tip**: Usa `npm run seed` después de cada `git pull` para asegurar que tienes los últimos datos de prueba.

