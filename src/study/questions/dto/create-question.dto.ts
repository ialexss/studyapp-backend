import { IsString, IsNumber, IsOptional, IsEnum, IsArray, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { QuestionDifficulty } from '../entities/question.entity';

export class CreateQuestionDto {
  @ApiProperty({ description: 'ID del tema', example: 1 })
  @IsNumber()
  topicId: number;

  @ApiProperty({ description: 'Texto de la pregunta', example: '¿Qué es el modelo en espiral?' })
  @IsString()
  question: string;

  @ApiProperty({ 
    description: 'Respuesta correcta', 
    example: 'El modelo en espiral es un modelo de proceso de software que combina elementos del modelo en cascada con la filosofía iterativa del prototipado.' 
  })
  @IsString()
  answer: string;

  @ApiPropertyOptional({ 
    description: 'Puntos clave de la respuesta', 
    example: ['Combina cascada y prototipado', 'Enfoque iterativo', 'Gestión de riesgos'] 
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  keyPoints?: string[];

  @ApiPropertyOptional({ 
    description: 'Dificultad de la pregunta', 
    enum: QuestionDifficulty,
    example: QuestionDifficulty.MEDIUM 
  })
  @IsOptional()
  @IsEnum(QuestionDifficulty)
  difficulty?: QuestionDifficulty;

  @ApiPropertyOptional({ 
    description: 'Tags para categorización', 
    example: ['metodologías', 'proceso'] 
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ description: 'Marcar para repaso rápido', example: true })
  @IsOptional()
  @IsBoolean()
  isQuickReview?: boolean;

  @ApiPropertyOptional({ description: 'Orden de visualización', example: 1 })
  @IsOptional()
  @IsNumber()
  order?: number;

  @ApiPropertyOptional({ description: 'Estado activo', example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
