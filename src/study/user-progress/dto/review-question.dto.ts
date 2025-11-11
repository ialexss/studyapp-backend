import { IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReviewQuestionDto {
  @ApiProperty({ description: 'ID de la pregunta', example: 1 })
  @IsNumber()
  questionId: number;

  @ApiProperty({ description: 'Si la respuesta fue correcta', example: true })
  @IsBoolean()
  wasCorrect: boolean;
}
