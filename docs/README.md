# 📚 Documentación del Proyecto

Esta carpeta contiene toda la documentación técnica y guías del sistema de autenticación y autorización.

## 📑 Índice de Documentación

### [🌱 SEEDS.md](./SEEDS.md)
Guía completa de seeds (datos iniciales).

**Contenido:**
- Qué datos se crean con los seeds
- Comandos disponibles (seed, seed:clear, seed:reset)
- Cómo personalizar los seeds
- Verificar datos insertados
- Troubleshooting común

**Útil para:** Inicializar la base de datos rápidamente con datos de prueba sin tener que insertarlos manualmente.

---

### [📘 SWAGGER.md](./SWAGGER.md)
Guía completa de uso de Swagger/OpenAPI.

**Contenido:**
- Cómo acceder a la documentación interactiva
- Uso de autenticación en Swagger
- Probar endpoints directamente desde el navegador
- Exportar documentación (JSON/YAML)
- Troubleshooting común

**Útil para:** Explorar y probar la API de forma interactiva sin necesidad de herramientas externas.

---

### [🏗️ ARCHITECTURE.md](./ARCHITECTURE.md)
Documentación detallada de la arquitectura del sistema.

**Contenido:**
- Estructura de módulos (Permissions, Roles, Users, Auth)
- Sistema de autenticación con JWT
- Sistema de autorización (Guards y Decoradores)
- Modelo de datos y relaciones
- Endpoints disponibles
- Ejemplos de uso de guards
- Buenas prácticas implementadas

**Útil para:** Entender la arquitectura completa del sistema y cómo están organizados los módulos.

---

### [🔧 API_EXAMPLES.md](./API_EXAMPLES.md)
Ejemplos completos de uso de la API con curl.

**Contenido:**
- Crear permisos y roles
- Registrar y autenticar usuarios
- Gestión de usuarios, roles y permisos
- Ejemplos de uso de guards en controladores
- Configuración de Postman
- Flujo completo de ejemplo

**Útil para:** Probar la API y ver ejemplos prácticos de cada endpoint.

---

### [🚀 SETUP_INICIAL.md](./SETUP_INICIAL.md)
Guía paso a paso para configurar el sistema por primera vez.

**Contenido:**
- Crear permisos básicos del sistema
- Crear roles (Admin, Moderator, User)
- Crear usuario administrador
- Script de setup automatizado
- Estructura de permisos y roles creados
- Cómo agregar permisos para nuevos recursos

**Útil para:** Configurar el sistema desde cero con datos iniciales.

---

### [⚙️ CONFIGURACION.md](./CONFIGURACION.md)
Guía completa de configuración de variables de entorno.

**Contenido:**
- Explicación de todas las variables de entorno
- Configuración según entorno (desarrollo, producción)
- Cómo generar JWT secret seguro
- Configuración de base de datos
- Troubleshooting común
- Buenas prácticas de seguridad

**Útil para:** Configurar el entorno de desarrollo o producción correctamente.

---

## 🗺️ Mapa de Navegación

```
Inicio
├── README.md (raíz del proyecto)
│
└── docs/
    ├── README.md (este archivo)
    ├── ARCHITECTURE.md (arquitectura detallada)
    ├── API_EXAMPLES.md (ejemplos de uso)
    ├── SETUP_INICIAL.md (configuración inicial)
    └── CONFIGURACION.md (variables de entorno)
```

## 🎯 Rutas de Aprendizaje

### Para Desarrolladores Nuevos:
1. Lee el **README.md** principal (raíz del proyecto)
2. Revisa **CONFIGURACION.md** para configurar tu entorno
3. Ejecuta **`npm run seed`** para crear datos iniciales (ver **SEEDS.md**)
4. Abre **Swagger** en [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
5. Lee **SWAGGER.md** para aprender a usar la documentación interactiva
6. Explora **API_EXAMPLES.md** para ver ejemplos con curl
7. Profundiza con **ARCHITECTURE.md** para entender la arquitectura

### Para Integración Rápida (⚡ Más Rápido):
1. **SEEDS.md** - Ejecutar `npm run seed` (automatizado)
2. **SWAGGER.md** - Usar la documentación interactiva
3. Abrir **http://localhost:3000/api/docs** y probar endpoints

### Para Integración Manual (🔧 Más Control):
1. **SETUP_INICIAL.md** - Configurar datos manualmente con curl
2. **API_EXAMPLES.md** - Ejemplos detallados de cada endpoint

### Para Desarrollo:
1. **ARCHITECTURE.md** - Entender la arquitectura
2. **SWAGGER.md** - Documentar nuevos endpoints
3. **API_EXAMPLES.md** - Ver ejemplos de guards y decoradores
4. **CONFIGURACION.md** - Ajustar configuración según necesidades

### Para Producción:
1. **CONFIGURACION.md** - Configurar variables de entorno seguras
2. **ARCHITECTURE.md** - Revisar consideraciones de seguridad

## 📝 Convenciones

- Todos los archivos están en formato Markdown (.md)
- Los ejemplos de código usan sintaxis resaltada
- Los comandos de terminal están en bloques de código bash
- Las URLs de API asumen `http://localhost:3000/api` como base

## 🔗 Enlaces Rápidos

| Documento | Descripción Rápida | Link |
|-----------|-------------------|------|
| Seeds | Datos iniciales automatizados | [SEEDS.md](./SEEDS.md) |
| Swagger/OpenAPI | Documentación interactiva | [SWAGGER.md](./SWAGGER.md) |
| Arquitectura | Estructura del sistema | [ARCHITECTURE.md](./ARCHITECTURE.md) |
| Ejemplos API | Uso con curl | [API_EXAMPLES.md](./API_EXAMPLES.md) |
| Setup Inicial | Configuración manual | [SETUP_INICIAL.md](./SETUP_INICIAL.md) |
| Configuración | Variables de entorno | [CONFIGURACION.md](./CONFIGURACION.md) |
| README Principal | Inicio | [../README.md](../README.md) |

## 💡 Tips

- Usa Ctrl+F (Cmd+F en Mac) para buscar dentro de cada documento
- Los ejemplos de curl pueden ejecutarse directamente en la terminal
- Reemplaza `TU_ACCESS_TOKEN` con el token real obtenido del login
- Ajusta las URLs si cambias el puerto o el prefijo de la API

## 📧 Contribuir a la Documentación

Si encuentras algo que mejorar en la documentación:
1. Identifica el archivo correspondiente
2. Haz los cambios necesarios
3. Mantén el formato Markdown consistente
4. Actualiza este índice si es necesario

---

[← Volver al README principal](../README.md)

