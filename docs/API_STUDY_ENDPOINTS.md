# API Endpoints - Sistema de Estudio

## 📋 Resumen

API REST completa para el sistema de estudio con flashcards, spaced repetition y tracking de progreso.

**Base URL**: `http://localhost:3000/api`  
**Documentación Swagger**: `http://localhost:3000/api/docs`

---

## 🔐 Autenticación

Todos los endpoints requieren autenticación JWT excepto los públicos (`/auth/login`, `/auth/register`).

**Header requerido**:
```
Authorization: Bearer <token>
```

---

## 📚 Topics (Temas)

### `GET /topics`
Listar todos los temas activos.

**Response**:
```json
[
  {
    "id": 1,
    "name": "Ingeniería de Software",
    "description": "Conceptos fundamentales...",
    "icon": "BookOpen",
    "color": "blue",
    "parentId": null,
    "order": 1,
    "isActive": true
  }
]
```

### `GET /topics/:id`
Obtener un tema específico con sus subtemas y preguntas.

### `GET /topics/:id/subtopics`
Obtener subtemas de un tema.

### `POST /topics`
Crear un nuevo tema.

**Permisos requeridos**: `topics:create`

**Body**:
```json
{
  "name": "Ingeniería de Software",
  "description": "Conceptos fundamentales de ingeniería de software",
  "icon": "BookOpen",
  "color": "blue",
  "parentId": null,
  "order": 1
}
```

### `PATCH /topics/:id`
Actualizar un tema.

**Permisos requeridos**: `topics:update`

### `DELETE /topics/:id`
Eliminar un tema (soft delete).

**Permisos requeridos**: `topics:delete`

---

## ❓ Questions (Preguntas)

### `GET /questions`
Listar todas las preguntas.

**Query params**:
- `topicId` (opcional): Filtrar por tema

**Response**:
```json
[
  {
    "id": 1,
    "topicId": 1,
    "question": "¿Qué es el modelo en espiral?",
    "answer": "El modelo en espiral es...",
    "keyPoints": ["Combina cascada y prototipado", "Enfoque iterativo"],
    "difficulty": "medium",
    "tags": ["metodologías", "proceso"],
    "isQuickReview": true,
    "order": 1
  }
]
```

### `GET /questions/quick-review`
Obtener preguntas marcadas para repaso rápido.

### `GET /questions/:id`
Obtener una pregunta específica.

### `POST /questions`
Crear una nueva pregunta.

**Permisos requeridos**: `questions:create`

**Body**:
```json
{
  "topicId": 1,
  "question": "¿Qué es el modelo en espiral?",
  "answer": "El modelo en espiral es un modelo de proceso...",
  "keyPoints": ["Combina cascada y prototipado", "Enfoque iterativo"],
  "difficulty": "medium",
  "tags": ["metodologías", "proceso"],
  "isQuickReview": true,
  "order": 1
}
```

### `PATCH /questions/:id`
Actualizar una pregunta.

**Permisos requeridos**: `questions:update`

### `DELETE /questions/:id`
Eliminar una pregunta (soft delete).

**Permisos requeridos**: `questions:delete`

---

## 📊 User Progress (Progreso del Usuario)

### `GET /progress/my-progress`
Obtener progreso general del usuario autenticado.

**Response**:
```json
[
  {
    "id": 1,
    "userId": 1,
    "questionId": 1,
    "easeFactor": 2.5,
    "interval": 6,
    "repetitions": 2,
    "nextReviewDate": "2025-11-16",
    "timesReviewed": 5,
    "timesCorrect": 4,
    "timesIncorrect": 1,
    "lastReviewedAt": "2025-11-10T19:00:00Z",
    "question": { ... }
  }
]
```

### `GET /progress/due-today`
Obtener preguntas pendientes de revisión para hoy (según algoritmo SM-2).

**Response**: Array de `UserProgress` con preguntas que deben revisarse hoy.

### `GET /progress/streak`
Obtener racha de estudio del usuario.

**Response**:
```json
{
  "id": 1,
  "userId": 1,
  "currentStreak": 7,
  "longestStreak": 15,
  "lastStudyDate": "2025-11-10"
}
```

### `POST /progress/review`
Registrar revisión de una pregunta (actualiza algoritmo SM-2).

**Body**:
```json
{
  "questionId": 1,
  "wasCorrect": true
}
```

**Response**: `UserProgress` actualizado con nuevos valores de `easeFactor`, `interval`, `nextReviewDate`, etc.

**Lógica SM-2**:
- Si `wasCorrect = true`: aumenta intervalo y repeticiones
- Si `wasCorrect = false`: resetea repeticiones e intervalo a 1 día

### `GET /progress/question/:questionId`
Obtener progreso de una pregunta específica.

---

## 🎓 Study Sessions (Sesiones de Estudio)

### `POST /study-sessions`
Iniciar una nueva sesión de estudio.

**Body**:
```json
{
  "topicId": 1,
  "mode": "flashcard"
}
```

**Modos disponibles**:
- `flashcard`: Modo flashcards (Entendido/Necesito repasar)
- `exam`: Modo examen/defensa
- `quick-review`: Modo repaso rápido

**Response**:
```json
{
  "id": 1,
  "userId": 1,
  "topicId": 1,
  "mode": "flashcard",
  "startedAt": "2025-11-10T19:00:00Z",
  "endedAt": null,
  "duration": 0,
  "questionsReviewed": 0,
  "questionsCorrect": 0,
  "questionsIncorrect": 0,
  "isCompleted": false
}
```

### `GET /study-sessions`
Obtener historial de sesiones del usuario.

**Response**: Array de sesiones ordenadas por fecha (más recientes primero).

### `GET /study-sessions/:id`
Obtener detalle de una sesión con todas sus respuestas.

**Response**:
```json
{
  "id": 1,
  "userId": 1,
  "topicId": 1,
  "topic": { ... },
  "mode": "flashcard",
  "startedAt": "2025-11-10T19:00:00Z",
  "endedAt": "2025-11-10T19:30:00Z",
  "duration": 1800,
  "questionsReviewed": 10,
  "questionsCorrect": 8,
  "questionsIncorrect": 2,
  "isCompleted": true,
  "answers": [
    {
      "id": 1,
      "questionId": 1,
      "question": { ... },
      "wasCorrect": true,
      "userAnswer": "El modelo en espiral...",
      "audioUrl": null,
      "timeSpent": 45,
      "answeredAt": "2025-11-10T19:05:00Z"
    }
  ]
}
```

### `POST /study-sessions/:id/answer`
Registrar una respuesta en la sesión.

**Body**:
```json
{
  "questionId": 1,
  "wasCorrect": true,
  "userAnswer": "El modelo en espiral combina...",
  "audioUrl": "https://storage.com/audio/123.mp3",
  "timeSpent": 45
}
```

**Efectos**:
1. Crea registro de `SessionAnswer`
2. Actualiza estadísticas de la sesión
3. Actualiza progreso del usuario con algoritmo SM-2
4. Actualiza racha de estudio

### `PATCH /study-sessions/:id/end`
Finalizar sesión de estudio.

**Response**: Sesión con `endedAt`, `duration` y `isCompleted` actualizados.

---

## 📈 Statistics (Estadísticas)

### `GET /statistics/overview`
Obtener resumen general de estadísticas del usuario.

**Response**:
```json
{
  "totalQuestions": 50,
  "totalReviews": 150,
  "totalCorrect": 120,
  "totalIncorrect": 30,
  "successRate": 80.0,
  "currentStreak": 7,
  "longestStreak": 15,
  "totalStudyTime": 18000,
  "totalSessions": 25
}
```

### `GET /statistics/difficult?limit=10`
Obtener preguntas más difíciles del usuario.

**Query params**:
- `limit` (opcional, default: 10): Número de preguntas a retornar

**Response**:
```json
[
  {
    "question": {
      "id": 5,
      "question": "¿Qué es SOLID?",
      "answer": "...",
      "topic": { ... }
    },
    "timesReviewed": 10,
    "timesCorrect": 4,
    "timesIncorrect": 6,
    "successRate": 40
  }
]
```

### `GET /statistics/by-topic`
Obtener estadísticas agrupadas por tema.

**Response**:
```json
[
  {
    "topicName": "Ingeniería de Software",
    "totalQuestions": 15,
    "totalReviews": 45,
    "totalCorrect": 38,
    "totalIncorrect": 7,
    "successRate": 84
  },
  {
    "topicName": "Bases de Datos",
    "totalQuestions": 12,
    "totalReviews": 36,
    "totalCorrect": 30,
    "totalIncorrect": 6,
    "successRate": 83
  }
]
```

---

## 🔑 Permisos Requeridos

Para crear/editar/eliminar temas y preguntas, el usuario debe tener los siguientes permisos:

- `topics:create` - Crear temas
- `topics:update` - Actualizar temas
- `topics:delete` - Eliminar temas
- `questions:create` - Crear preguntas
- `questions:update` - Actualizar preguntas
- `questions:delete` - Eliminar preguntas

Los endpoints de progreso, sesiones y estadísticas solo requieren autenticación (no permisos especiales).

---

## 🧪 Flujo de Uso Típico

### 1. Iniciar Sesión de Estudio

```bash
# 1. Obtener preguntas pendientes para hoy
GET /progress/due-today

# 2. Iniciar sesión de estudio
POST /study-sessions
{
  "topicId": 1,
  "mode": "flashcard"
}

# 3. Por cada pregunta:
POST /study-sessions/:sessionId/answer
{
  "questionId": 1,
  "wasCorrect": true,
  "timeSpent": 45
}

# 4. Finalizar sesión
PATCH /study-sessions/:sessionId/end
```

### 2. Ver Progreso

```bash
# Ver racha
GET /progress/streak

# Ver estadísticas generales
GET /statistics/overview

# Ver preguntas difíciles
GET /statistics/difficult?limit=5

# Ver progreso por tema
GET /statistics/by-topic
```

---

## 📝 Notas Importantes

1. **Algoritmo SM-2**: El sistema usa el algoritmo SuperMemo SM-2 para calcular intervalos de revisión adaptativos.

2. **Soft Delete**: Los temas y preguntas no se eliminan físicamente, solo se marcan como inactivos (`isActive = false`).

3. **Racha Automática**: La racha se actualiza automáticamente cada vez que se registra una respuesta en una sesión.

4. **Validación**: Todos los DTOs tienen validación automática con `class-validator`.

5. **Swagger**: La documentación interactiva completa está disponible en `/api/docs`.

---

**Documento creado**: 2025-11-10  
**Versión**: 1.0
