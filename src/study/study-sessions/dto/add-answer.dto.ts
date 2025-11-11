import { IsNumber, IsBoolean, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AddAnswerDto {
  @ApiProperty({ description: 'ID de la pregunta', example: 1 })
  @IsNumber()
  questionId: number;

  @ApiProperty({ description: 'Si la respuesta fue correcta (Entendido/Necesito repasar)', example: true })
  @IsBoolean()
  wasCorrect: boolean;

  @ApiPropertyOptional({ description: 'Respuesta escrita del usuario', example: 'El modelo en espiral combina...' })
  @IsOptional()
  @IsString()
  userAnswer?: string;

  @ApiPropertyOptional({ description: 'URL del audio grabado', example: 'https://storage.com/audio/123.mp3' })
  @IsOptional()
  @IsString()
  audioUrl?: string;

  @ApiPropertyOptional({ description: 'Tiempo invertido en segundos', example: 45 })
  @IsOptional()
  @IsNumber()
  timeSpent?: number;
}
