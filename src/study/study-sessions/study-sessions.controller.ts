import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { StudySessionsService } from './study-sessions.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { AddAnswerDto } from './dto/add-answer.dto';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@ApiTags('Study Sessions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('study-sessions')
export class StudySessionsController {
  constructor(private readonly sessionsService: StudySessionsService) {}

  @Post()
  @ApiOperation({ summary: 'Iniciar una nueva sesión de estudio' })
  @ApiResponse({ status: 201, description: 'Sesión creada exitosamente' })
  create(
    @CurrentUser() user: any,
    @Body() createSessionDto: CreateSessionDto,
  ) {
    return this.sessionsService.create(user.id, createSessionDto.topicId, createSessionDto.mode);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener historial de sesiones del usuario' })
  @ApiResponse({ status: 200, description: 'Lista de sesiones' })
  findAll(@CurrentUser() user: any) {
    return this.sessionsService.findByUser(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener detalle de una sesión' })
  @ApiResponse({ status: 200, description: 'Sesión encontrada' })
  @ApiResponse({ status: 404, description: 'Sesión no encontrada' })
  findOne(@Param('id') id: string) {
    return this.sessionsService.findOne(+id);
  }

  @Post(':id/answer')
  @ApiOperation({ summary: 'Registrar respuesta en la sesión' })
  @ApiResponse({ status: 201, description: 'Respuesta registrada' })
  addAnswer(
    @Param('id') id: string,
    @Body() addAnswerDto: AddAnswerDto,
  ) {
    return this.sessionsService.addAnswer(
      +id,
      addAnswerDto.questionId,
      addAnswerDto.wasCorrect,
      addAnswerDto.userAnswer,
      addAnswerDto.audioUrl,
      addAnswerDto.timeSpent,
    );
  }

  @Patch(':id/end')
  @ApiOperation({ summary: 'Finalizar sesión de estudio' })
  @ApiResponse({ status: 200, description: 'Sesión finalizada' })
  endSession(@Param('id') id: string) {
    return this.sessionsService.endSession(+id);
  }
}
