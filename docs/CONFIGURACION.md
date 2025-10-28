# Guía de Configuración

## Archivos de Configuración

### `.env` - Configuración Local (No se sube a Git)

Este archivo contiene las variables de entorno para tu instalación local. Ya está creado con valores por defecto.

**Ubicación**: `/api-gest-com/.env`

**Contenido actual**:
```env
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3307
DB_USERNAME=user_gest_com
DB_PASSWORD=root
DB_DATABASE=db_gest_com

JWT_SECRET=sistema-gestion-comercial-secret-key-super-seguro-2024-cambiar-en-produccion
JWT_EXPIRES_IN=1d

PORT=3000
NODE_ENV=development
```

### `.env.example` - Plantilla de Configuración (Se sube a Git)

Este archivo es una plantilla con todas las variables necesarias y sus descripciones. Otros desarrolladores pueden copiarlo para crear su propio `.env`.

**Ubicación**: `/api-gest-com/.env.example`

## Variables de Entorno Explicadas

### Base de Datos

| Variable | Descripción | Valor por defecto | Ejemplo |
|----------|-------------|-------------------|---------|
| `DB_TYPE` | Tipo de base de datos | `mysql` | `mysql`, `postgres`, `mariadb` |
| `DB_HOST` | Host de la BD | `localhost` | `localhost`, `192.168.1.100` |
| `DB_PORT` | Puerto de la BD | `3307` | `3307`, `3306` |
| `DB_USERNAME` | Usuario de la BD | `user_gest_com` | `root`, `admin` |
| `DB_PASSWORD` | Contraseña de la BD | `root` | `mipassword123` |
| `DB_DATABASE` | Nombre de la BD | `db_gest_com` | `mi_base_datos` |

### JWT (JSON Web Token)

| Variable | Descripción | Valor por defecto | Ejemplo |
|----------|-------------|-------------------|---------|
| `JWT_SECRET` | Clave secreta para firmar tokens | (ver abajo) | Ver sección "Generar JWT Secret" |
| `JWT_EXPIRES_IN` | Tiempo de expiración del token | `1d` | `1h`, `7d`, `30m`, `60s` |

### Aplicación

| Variable | Descripción | Valor por defecto | Ejemplo |
|----------|-------------|-------------------|---------|
| `PORT` | Puerto de la aplicación | `3000` | `3000`, `8080`, `5000` |
| `NODE_ENV` | Entorno de ejecución | `development` | `development`, `production`, `test` |

## Configuración Según Entorno

### Desarrollo Local

```env
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=3307
JWT_EXPIRES_IN=1d
# synchronize: true (se activa automáticamente)
```

### Producción

```env
NODE_ENV=production
PORT=3000
DB_HOST=tu-servidor-bd.com
DB_PORT=3306
JWT_SECRET=usar-clave-super-segura-generada-aleatoriamente
JWT_EXPIRES_IN=1h
# synchronize: false (se desactiva automáticamente para evitar pérdida de datos)
```

## Generar JWT Secret Seguro

Para producción, genera una clave JWT segura:

### Método 1: Node.js
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Método 2: OpenSSL
```bash
openssl rand -hex 64
```

### Método 3: Online
Usa un generador de contraseñas online y genera una clave de al menos 64 caracteres.

**Ejemplo de clave segura**:
```
a8f5f167f44f4964e6c998dee827110c03e5f5d65b7e8d8f3e5f5d65b7e8d8f3a8f5f167f44f4964e6c998dee827110c
```

## Cambiar Configuración de Base de Datos

### Si usas Docker Compose (Recomendado)

El archivo `docker-compose.yml` ya está configurado. Solo ejecuta:

```bash
docker-compose up -d
```

### Si usas MySQL Local

1. Edita el archivo `.env`:
```env
DB_HOST=localhost
DB_PORT=3306        # Puerto por defecto de MySQL
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_password
DB_DATABASE=tu_base_datos
```

2. Crea la base de datos:
```sql
CREATE DATABASE tu_base_datos;
```

### Si usas otro servidor

1. Edita el archivo `.env`:
```env
DB_HOST=192.168.1.100    # IP del servidor
DB_PORT=3306
DB_USERNAME=usuario_remoto
DB_PASSWORD=password_remoto
DB_DATABASE=base_datos_remota
```

## Configuración de Expiración de Tokens

El formato sigue la sintaxis de [vercel/ms](https://github.com/vercel/ms):

| Valor | Significado |
|-------|-------------|
| `60s` | 60 segundos |
| `5m` | 5 minutos |
| `30m` | 30 minutos |
| `1h` | 1 hora |
| `12h` | 12 horas |
| `1d` | 1 día |
| `7d` | 7 días |
| `30d` | 30 días |

**Recomendaciones**:
- **Desarrollo**: `1d` o `7d` (para no estar haciendo login constantemente)
- **Producción**: `1h` o `4h` (balance entre seguridad y UX)
- **APIs públicas**: `30m` o menos
- **Apps móviles**: Usar refresh tokens (implementar en el futuro)

## Cambiar Puerto de la Aplicación

Si el puerto 3000 está ocupado:

```env
PORT=8080
```

La aplicación estará disponible en: `http://localhost:8080/api`

## Verificar Configuración

### Ver variables de entorno cargadas

Puedes agregar un endpoint temporal para verificar (solo en desarrollo):

```typescript
// En app.controller.ts
@Get('config')
getConfig() {
  if (process.env.NODE_ENV !== 'development') {
    throw new ForbiddenException();
  }
  return {
    port: process.env.PORT,
    dbHost: process.env.DB_HOST,
    dbPort: process.env.DB_PORT,
    dbName: process.env.DB_DATABASE,
    nodeEnv: process.env.NODE_ENV,
    jwtExpires: process.env.JWT_EXPIRES_IN,
  };
}
```

### Probar conexión a la base de datos

```bash
npm run start:dev
```

Si la conexión es exitosa, verás:
```
[Nest] Application is running on: http://[::1]:3000
```

Si hay error de conexión, verás:
```
Error: connect ECONNREFUSED 127.0.0.1:3307
```

## Configuración por Defecto

Si no existe el archivo `.env`, la aplicación usa estos valores por defecto (definidos en `app.module.ts`):

```typescript
{
  type: 'mysql',
  host: 'localhost',
  port: 3307,
  username: 'user_gest_com',
  password: 'root',
  database: 'db_gest_com',
  synchronize: true, // solo en development
}
```

## Troubleshooting

### Error: "Cannot connect to database"

1. Verifica que MySQL está corriendo:
```bash
# Si usas Docker
docker ps

# Si usas MySQL local
mysql -u user_gest_com -p -h localhost -P 3307
```

2. Verifica las credenciales en `.env`

3. Verifica el puerto (3307 para Docker, 3306 para MySQL local)

### Error: "JWT secret not found"

El JWT_SECRET está mal configurado. Verifica que:
1. El archivo `.env` existe
2. La variable `JWT_SECRET` tiene un valor
3. No hay espacios antes o después del `=`

### La aplicación no carga el `.env`

1. Verifica que el archivo se llama exactamente `.env` (con el punto al inicio)
2. Verifica que está en la raíz del proyecto
3. Reinicia la aplicación: `npm run start:dev`

## Múltiples Entornos

Puedes crear archivos para diferentes entornos:

```
.env                    # Local development (no se sube a Git)
.env.example            # Template (se sube a Git)
.env.development        # Development específico
.env.test              # Testing
.env.production        # Production (no se sube a Git)
```

Para usar un archivo específico:
```bash
# En package.json
"start:prod": "NODE_ENV=production node dist/main"
```

## Seguridad

### ⚠️ NUNCA subas estos archivos a Git:
- `.env`
- `.env.local`
- `.env.production`
- Cualquier archivo con credenciales reales

### ✅ SÍ puedes subir:
- `.env.example`
- `docker-compose.yml`
- Archivos de configuración sin credenciales

### 🔒 En Producción:
1. Usa variables de entorno del sistema operativo
2. Usa servicios de gestión de secretos (AWS Secrets Manager, HashiCorp Vault)
3. Genera un JWT_SECRET único y seguro
4. Cambia todas las contraseñas por defecto
5. Usa HTTPS
6. Configura `NODE_ENV=production`

## Comandos Útiles

```bash
# Ver el contenido del .env
cat .env

# Copiar .env.example a .env
cp .env.example .env

# Editar .env
nano .env
# o
vim .env

# Verificar que Git ignora .env
git status

# Generar nuevo JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Resumen Rápido

✅ **Archivos creados**:
- `.env` - Configuración local (ignorado por Git)
- `.env.example` - Plantilla (subido a Git)

✅ **Configuración actual**:
- Base de datos: MySQL en `localhost:3307`
- Puerto de la app: `3000`
- JWT expira en: `1 día`
- Entorno: `development`

✅ **Próximos pasos**:
1. Si usas Docker: `docker-compose up -d`
2. Iniciar app: `npm run start:dev`
3. Seguir SETUP_INICIAL.md para crear roles y permisos

---

**Nota**: Este archivo es solo para referencia. La configuración real está en `.env`.

