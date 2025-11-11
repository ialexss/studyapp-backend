import { IsArray, ValidateNested, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { BulkQuestionItemDto } from './bulk-question-item.dto';

export class BulkCreateQuestionsDto {
  @ApiProperty({ description: 'ID del tema', example: 1 })
  @IsNumber()
  topicId: number;

  @ApiProperty({
    description: 'Array de preguntas a crear',
    type: [BulkQuestionItemDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BulkQuestionItemDto)
  questions: BulkQuestionItemDto[];
}
