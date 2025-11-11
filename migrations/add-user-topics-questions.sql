-- Agregar columnas para temas y preguntas personalizados por usuario
-- Ejecutar: docker exec mysql_db_studyapp mysql -u root -proot db_studyapp < migrations/add-user-topics-questions.sql

-- Agregar userId e isPublic a topics
ALTER TABLE topics 
ADD COLUMN userId INT NULL AFTER parentId,
ADD COLUMN isPublic BOOLEAN DEFAULT FALSE AFTER userId;

-- Agregar índice para mejorar performance
ALTER TABLE topics ADD INDEX idx_topics_userId (userId);

-- Agregar userId a questions
ALTER TABLE questions 
ADD COLUMN userId INT NULL AFTER topicId;

-- Agregar índice para mejorar performance
ALTER TABLE questions ADD INDEX idx_questions_userId (userId);

-- Comentarios para documentación
ALTER TABLE topics MODIFY COLUMN userId INT NULL COMMENT 'ID del usuario propietario (NULL = tema público del sistema)';
ALTER TABLE topics MODIFY COLUMN isPublic BOOLEAN DEFAULT FALSE COMMENT 'Si es TRUE, el tema es visible para todos los usuarios';
ALTER TABLE questions MODIFY COLUMN userId INT NULL COMMENT 'ID del usuario propietario (NULL = pregunta pública del sistema)';
