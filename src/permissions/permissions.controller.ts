import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { PermissionsService } from './permissions.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@ApiTags('permissions')
@ApiBearerAuth('JWT-auth')
@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear un nuevo permiso' })
  @ApiResponse({
    status: 201,
    description: 'Permiso creado exitosamente',
  })
  @ApiResponse({
    status: 409,
    description: 'El permiso ya existe',
  })
  @ApiResponse({
    status: 401,
    description: 'No autorizado',
  })
  create(@Body() createPermissionDto: CreatePermissionDto) {
    return this.permissionsService.create(createPermissionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los permisos' })
  @ApiQuery({
    name: 'active',
    required: false,
    description: 'Filtrar solo permisos activos',
    example: 'true',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de permisos',
  })
  findAll(@Query('active') active?: string) {
    if (active === 'true') {
      return this.permissionsService.findAllActive();
    }
    return this.permissionsService.findAll();
  }

  @Get('search')
  @ApiOperation({ summary: 'Buscar permisos por recurso y acción' })
  @ApiQuery({
    name: 'resource',
    required: true,
    description: 'Recurso del permiso',
    example: 'users',
  })
  @ApiQuery({
    name: 'action',
    required: true,
    description: 'Acción del permiso',
    example: 'create',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de permisos que coinciden',
  })
  findByResourceAndAction(
    @Query('resource') resource: string,
    @Query('action') action: string,
  ) {
    return this.permissionsService.findByResourceAndAction(resource, action);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un permiso por ID' })
  @ApiParam({
    name: 'id',
    description: 'ID del permiso',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Permiso encontrado',
  })
  @ApiResponse({
    status: 404,
    description: 'Permiso no encontrado',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permissionsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un permiso' })
  @ApiParam({
    name: 'id',
    description: 'ID del permiso',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Permiso actualizado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Permiso no encontrado',
  })
  @ApiResponse({
    status: 409,
    description: 'El nombre del permiso ya existe',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePermissionDto: UpdatePermissionDto,
  ) {
    return this.permissionsService.update(id, updatePermissionDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un permiso' })
  @ApiParam({
    name: 'id',
    description: 'ID del permiso',
    example: 1,
  })
  @ApiResponse({
    status: 204,
    description: 'Permiso eliminado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Permiso no encontrado',
  })
  @ApiResponse({
    status: 400,
    description: 'No se puede eliminar el permiso porque está asignado a roles',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.permissionsService.remove(id);
  }
}

