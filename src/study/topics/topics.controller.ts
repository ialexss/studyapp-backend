import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TopicsService } from './topics.service';
import { CreateTopicDto } from './dto/create-topic.dto';
import { UpdateTopicDto } from './dto/update-topic.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../auth/guards/permissions.guard';
import { Permissions } from '../../auth/decorators/permissions.decorator';
import { Public } from '../../auth/decorators/public.decorator';

@ApiTags('Topics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('topics')
export class TopicsController {
  constructor(private readonly topicsService: TopicsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo tema personal' })
  @ApiResponse({ status: 201, description: 'Tema creado exitosamente' })
  create(@Body() createTopicDto: CreateTopicDto, @Request() req) {
    return this.topicsService.create(createTopicDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los temas activos (públicos + propios)' })
  @ApiResponse({ status: 200, description: 'Lista de temas' })
  findAll(@Request() req) {
    return this.topicsService.findAll(req.user?.id);
  }

  @Get('my')
  @ApiOperation({ summary: 'Listar mis temas personales' })
  @ApiResponse({ status: 200, description: 'Lista de mis temas' })
  findMyTopics(@Request() req) {
    return this.topicsService.findMyTopics(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un tema por ID' })
  @ApiResponse({ status: 200, description: 'Tema encontrado' })
  @ApiResponse({ status: 404, description: 'Tema no encontrado' })
  findOne(@Param('id') id: string) {
    return this.topicsService.findOne(+id);
  }

  @Get(':id/subtopics')
  @ApiOperation({ summary: 'Obtener subtemas de un tema' })
  @ApiResponse({ status: 200, description: 'Lista de subtemas' })
  findSubtopics(@Param('id') id: string) {
    return this.topicsService.findSubtopics(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un tema' })
  @ApiResponse({ status: 200, description: 'Tema actualizado' })
  @ApiResponse({ status: 403, description: 'Sin permisos' })
  update(@Param('id') id: string, @Body() updateTopicDto: UpdateTopicDto, @Request() req) {
    return this.topicsService.update(+id, updateTopicDto, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un tema (soft delete)' })
  @ApiResponse({ status: 200, description: 'Tema eliminado' })
  @ApiResponse({ status: 403, description: 'Sin permisos' })
  remove(@Param('id') id: string, @Request() req) {
    return this.topicsService.remove(+id, req.user.id);
  }
}
