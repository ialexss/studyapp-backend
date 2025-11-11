import { IsNumber, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { StudyMode } from '../entities/study-session.entity';

export class CreateSessionDto {
  @ApiProperty({ description: 'ID del tema a estudiar', example: 1 })
  @IsNumber()
  topicId: number;

  @ApiProperty({ 
    description: 'Modo de estudio', 
    enum: StudyMode,
    example: StudyMode.FLASHCARD 
  })
  @IsEnum(StudyMode)
  mode: StudyMode;
}
