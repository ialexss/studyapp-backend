# 📘 Documentación Swagger/OpenAPI

La API cuenta con documentación interactiva completa utilizando Swagger (OpenAPI 3.0).

## 🚀 Acceder a Swagger

### URL de Documentación

Una vez que la aplicación esté corriendo, accede a:

```
http://localhost:3000/api/docs
```

Si cambiaste el puerto en las variables de entorno, usa:

```
http://localhost:{TU_PUERTO}/api/docs
```

## 📋 Características de la Documentación

### ✅ Información Incluida

- **Todos los endpoints documentados** con descripciones claras
- **Esquemas de request/response** con ejemplos
- **Códigos de estado HTTP** y sus significados
- **Modelos de datos (DTOs)** con validaciones
- **Autenticación Bearer JWT** configurada
- **Agrupación por tags** (auth, users, roles, permissions)
- **Try it out!** - Prueba los endpoints directamente desde el navegador

### 🏷️ Tags (Categorías)

| Tag | Descripción |
|-----|-------------|
| `auth` | Autenticación y registro |
| `users` | Gestión de usuarios |
| `roles` | Gestión de roles |
| `permissions` | Gestión de permisos |

## 🔐 Cómo Usar Autenticación en Swagger

### Paso 1: Registrar o hacer Login

1. Despliega el tag **auth**
2. Usa el endpoint `POST /api/auth/register` o `POST /api/auth/login`
3. Haz clic en **"Try it out"**
4. Ingresa los datos requeridos:

```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

5. Haz clic en **"Execute"**
6. **Copia el `access_token`** de la respuesta

### Paso 2: Autorizar con el Token

1. Haz clic en el botón **"Authorize"** (candado verde) en la parte superior derecha
2. En el modal que aparece, ingresa:
   ```
   Bearer {tu_access_token}
   ```
   O simplemente pega el token sin "Bearer " (Swagger lo agrega automáticamente)
3. Haz clic en **"Authorize"**
4. Haz clic en **"Close"**

### Paso 3: Usar Endpoints Protegidos

Ahora todos los endpoints que requieren autenticación (marcados con un candado 🔒) usarán automáticamente tu token.

## 💡 Funcionalidades Interactivas

### Try it out! (Probar Endpoint)

1. Despliega cualquier endpoint
2. Haz clic en **"Try it out"**
3. Modifica los parámetros/body según necesites
4. Haz clic en **"Execute"**
5. Verás la respuesta real del servidor

### Ejemplos Pre-llenados

Todos los DTOs incluyen ejemplos que puedes usar directamente:

- **Login**: `admin@example.com` / `admin123`
- **Crear Usuario**: Email, nombre, apellido y contraseña de ejemplo
- **Crear Rol**: Nombre y descripción de ejemplo
- **Crear Permiso**: Formato `recurso:accion`

### Copiar Respuestas

Puedes copiar las respuestas con un solo clic usando el botón de copiar en cada respuesta.

## 📖 Ejemplos de Uso

### 1. Flujo de Autenticación Completo

```
1. POST /api/auth/register
   Body: { email, password, firstName, lastName }
   → Obtiene: access_token

2. Click en "Authorize"
   → Ingresa el access_token

3. GET /api/auth/profile
   → Ve tu perfil completo
```

### 2. Gestión de Permisos y Roles

```
1. POST /api/permissions
   Body: { name: "users:create", resource: "users", action: "create" }
   
2. POST /api/roles
   Body: { name: "admin", permissionIds: [1, 2, 3] }
   
3. GET /api/roles/1
   → Ve el rol con sus permisos
```

### 3. Asignar Roles a Usuario

```
1. POST /api/users
   Body: { email, password, firstName, lastName }
   
2. POST /api/users/1/roles
   Body: { roleIds: [1] }
   
3. GET /api/users/1
   → Ve el usuario con sus roles y permisos
```

## 🎨 Personalización de Swagger

### Cambiar Título o Descripción

Edita `src/main.ts`:

```typescript
const config = new DocumentBuilder()
  .setTitle('Tu Título Personalizado')
  .setDescription('Tu descripción personalizada')
  .setVersion('2.0')
  // ...
```

### Agregar Más Servidores

```typescript
.addServer('http://localhost:3000', 'Development')
.addServer('https://staging.tuapi.com', 'Staging')
.addServer('https://api.tuapi.com', 'Production')
```

### Cambiar la Ruta de Swagger

En `main.ts`, cambia:

```typescript
SwaggerModule.setup('api/docs', app, document);
// Nueva ruta: http://localhost:3000/api/docs
```

## 📊 Schemas y Modelos

Swagger automáticamente documenta todos los DTOs y modelos:

### DTOs Disponibles

- **LoginDto**: Email y password
- **RegisterDto**: Registro completo de usuario
- **CreateUserDto**: Crear usuario (admin)
- **UpdateUserDto**: Actualizar usuario
- **CreateRoleDto**: Crear rol con permisos
- **UpdateRoleDto**: Actualizar rol
- **CreatePermissionDto**: Crear permiso
- **UpdatePermissionDto**: Actualizar permiso

Cada uno incluye:
- ✅ Descripción de cada campo
- ✅ Tipo de dato
- ✅ Validaciones (required, min/max length, format)
- ✅ Ejemplos de valores

## 🔍 Buscar en Swagger

Usa `Ctrl + F` (o `Cmd + F` en Mac) para buscar:
- Nombres de endpoints
- Descripciones
- Tags
- Nombres de modelos

## 📥 Exportar Documentación

### JSON

Accede a:
```
http://localhost:3000/api/docs-json
```

### YAML

Accede a:
```
http://localhost:3000/api/docs-yaml
```

Puedes usar estos archivos para:
- Generar clientes en otros lenguajes
- Importar en herramientas como Postman
- Compartir con tu equipo
- Versionamiento

## 🔧 Opciones Avanzadas

### Persistir Autorización

Por defecto, Swagger persiste tu token en localStorage. Si cierras y abres el navegador, el token seguirá ahí (configurado en `main.ts`):

```typescript
swaggerOptions: {
  persistAuthorization: true,
}
```

### Ordenar Endpoints

Los endpoints están ordenados alfabéticamente:

```typescript
swaggerOptions: {
  tagsSorter: 'alpha',
  operationsSorter: 'alpha',
}
```

## 🚫 Endpoints Públicos vs Protegidos

### Endpoints Públicos (sin candado 🔓)
- `POST /api/auth/register`
- `POST /api/auth/login`

### Endpoints Protegidos (con candado 🔒)
- Todos los demás endpoints requieren autenticación
- Verás el símbolo del candado junto al endpoint
- Debes estar autorizado para usarlos

## 💻 Comparación: Swagger vs Postman

| Característica | Swagger UI | Postman |
|----------------|------------|---------|
| Documentación integrada | ✅ | ❌ |
| No requiere instalación | ✅ | ❌ |
| Actualización automática | ✅ | ❌ |
| Testing de endpoints | ✅ | ✅ |
| Colecciones | ❌ | ✅ |
| Variables de entorno | ❌ | ✅ |
| Scripts pre/post request | ❌ | ✅ |

**Recomendación**: Usa Swagger para explorar y documentar, Postman para testing avanzado.

## 🐛 Troubleshooting

### Swagger no carga

1. **Verifica que la app esté corriendo**:
   ```bash
   npm run start:dev
   ```

2. **Verifica la URL correcta**:
   ```
   http://localhost:3000/api/docs
   ```

3. **Revisa la consola del navegador** (F12) para errores

### El token no funciona

1. **Verifica el formato**: Debe ser solo el token, sin "Bearer"
2. **Verifica que el token no haya expirado** (expira en 1 día por defecto)
3. **Haz login nuevamente** y copia el nuevo token

### Los endpoints no aparecen

1. **Verifica que los controladores tengan el decorador `@ApiTags`**
2. **Recompila la aplicación**: `npm run build`
3. **Reinicia el servidor**: `npm run start:dev`

### Error CORS al probar endpoints

Esto es normal en Swagger UI, CORS está habilitado por defecto en la configuración.

## 📱 Swagger en Móvil

Swagger UI funciona en navegadores móviles, aunque la experiencia es mejor en desktop. Accede desde tu celular usando:

```
http://TU_IP_LOCAL:3000/api/docs
```

## 🎓 Recursos Adicionales

- [Documentación oficial de Swagger](https://swagger.io/docs/)
- [Documentación de NestJS Swagger](https://docs.nestjs.com/openapi/introduction)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)

## 📝 Notas Importantes

- ⚠️ **No uses Swagger en producción sin protección adicional**
- ⚠️ Los tokens en Swagger se guardan en localStorage (solo desarrollo)
- ✅ Swagger se actualiza automáticamente cuando cambias el código
- ✅ Todos los ejemplos son funcionales y probados
- ✅ La documentación refleja exactamente la API real

---

**¿Necesitas ayuda?** Revisa los logs de la aplicación o contacta al equipo de desarrollo.

