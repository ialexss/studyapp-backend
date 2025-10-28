import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  MaxLength,
  IsOptional,
  IsBoolean,
} from 'class-validator';

export class CreatePermissionDto {
  @ApiProperty({
    description: 'Nombre único del permiso',
    example: 'users:create',
    maxLength: 100,
    type: String,
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  name: string;

  @ApiPropertyOptional({
    description: 'Descripción del permiso',
    example: 'Permite crear usuarios en el sistema',
    type: String,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Recurso al que aplica el permiso',
    example: 'users',
    maxLength: 50,
    type: String,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'El recurso no puede exceder 50 caracteres' })
  resource?: string;

  @ApiPropertyOptional({
    description: 'Acción que permite el permiso',
    example: 'create',
    maxLength: 50,
    type: String,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'La acción no puede exceder 50 caracteres' })
  action?: string;

  @ApiPropertyOptional({
    description: 'Estado activo del permiso',
    example: true,
    type: Boolean,
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

