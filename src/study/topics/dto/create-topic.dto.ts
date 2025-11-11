import { IsString, IsOptional, IsNumber, IsBoolean, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTopicDto {
  @ApiProperty({ description: 'Nombre del tema', example: 'Ingeniería de Software' })
  @IsString()
  @MaxLength(100)
  name: string;

  @ApiProperty({ description: 'Descripción del tema', example: 'Conceptos fundamentales de ingeniería de software' })
  @IsString()
  description: string;

  @ApiPropertyOptional({ description: 'Icono del tema', example: 'BookOpen' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  icon?: string;

  @ApiPropertyOptional({ description: 'Color del tema', example: 'blue' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  color?: string;

  @ApiPropertyOptional({ description: 'ID del tema padre (para subtemas)', example: 1 })
  @IsOptional()
  @IsNumber()
  parentId?: number;

  @ApiPropertyOptional({ description: 'Orden de visualización', example: 1 })
  @IsOptional()
  @IsNumber()
  order?: number;

  @ApiPropertyOptional({ description: 'Estado activo', example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Hacer tema público', example: false })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}
