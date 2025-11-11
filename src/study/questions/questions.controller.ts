import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { QuestionsService } from './questions.service';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { BulkCreateQuestionsDto } from './dto/bulk-create-questions.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../auth/guards/permissions.guard';
import { Permissions } from '../../auth/decorators/permissions.decorator';

@ApiTags('Questions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva pregunta personal' })
  @ApiResponse({ status: 201, description: 'Pregunta creada exitosamente' })
  create(@Body() createQuestionDto: CreateQuestionDto, @Request() req) {
    return this.questionsService.create(createQuestionDto, req.user.id);
  }

  @Post('bulk')
  @ApiOperation({ summary: 'Crear múltiples preguntas (carga masiva)' })
  @ApiResponse({ status: 201, description: 'Preguntas creadas exitosamente' })
  bulkCreate(@Body() bulkCreateDto: BulkCreateQuestionsDto, @Request() req) {
    return this.questionsService.bulkCreate(
      bulkCreateDto.topicId,
      bulkCreateDto.questions,
      req.user.id
    );
  }

  @Get('my')
  @ApiOperation({ summary: 'Listar mis preguntas personales' })
  @ApiResponse({ status: 200, description: 'Lista de mis preguntas' })
  findMyQuestions(@Request() req) {
    return this.questionsService.findMyQuestions(req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Listar preguntas' })
  @ApiQuery({ name: 'topicId', required: false, description: 'Filtrar por tema' })
  @ApiResponse({ status: 200, description: 'Lista de preguntas' })
  findAll(@Query('topicId') topicId?: string) {
    if (topicId) {
      return this.questionsService.findByTopic(+topicId);
    }
    return this.questionsService.findAll();
  }

  @Get('quick-review')
  @ApiOperation({ summary: 'Obtener preguntas para repaso rápido' })
  @ApiResponse({ status: 200, description: 'Lista de preguntas para repaso rápido' })
  findQuickReview() {
    return this.questionsService.findQuickReview();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una pregunta por ID' })
  @ApiResponse({ status: 200, description: 'Pregunta encontrada' })
  @ApiResponse({ status: 404, description: 'Pregunta no encontrada' })
  findOne(@Param('id') id: string) {
    return this.questionsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una pregunta' })
  @ApiResponse({ status: 200, description: 'Pregunta actualizada' })
  @ApiResponse({ status: 403, description: 'Sin permisos' })
  update(@Param('id') id: string, @Body() updateQuestionDto: UpdateQuestionDto, @Request() req) {
    return this.questionsService.update(+id, updateQuestionDto, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una pregunta (soft delete)' })
  @ApiResponse({ status: 200, description: 'Pregunta eliminada' })
  @ApiResponse({ status: 403, description: 'Sin permisos' })
  remove(@Param('id') id: string, @Request() req) {
    return this.questionsService.remove(+id, req.user.id);
  }
}
