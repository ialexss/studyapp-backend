import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UserProgressService } from './user-progress.service';
import { ReviewQuestionDto } from './dto/review-question.dto';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@ApiTags('User Progress')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('progress')
export class UserProgressController {
  constructor(private readonly progressService: UserProgressService) {}

  @Get('my-progress')
  @ApiOperation({ summary: 'Obtener mi progreso general' })
  @ApiResponse({ status: 200, description: 'Progreso del usuario' })
  getMyProgress(@CurrentUser() user: any) {
    return this.progressService.findByUser(user.id);
  }

  @Get('due-today')
  @ApiOperation({ summary: 'Obtener preguntas pendientes para hoy (Spaced Repetition)' })
  @ApiResponse({ status: 200, description: 'Lista de preguntas pendientes' })
  getDueToday(@CurrentUser() user: any) {
    return this.progressService.findDueToday(user.id);
  }

  @Get('streak')
  @ApiOperation({ summary: 'Obtener racha de estudio' })
  @ApiResponse({ status: 200, description: 'Racha actual y récord' })
  getStreak(@CurrentUser() user: any) {
    return this.progressService.getUserStreak(user.id);
  }

  @Post('review')
  @ApiOperation({ summary: 'Registrar revisión de pregunta (actualiza algoritmo SM-2)' })
  @ApiResponse({ status: 200, description: 'Progreso actualizado' })
  reviewQuestion(
    @CurrentUser() user: any,
    @Body() reviewDto: ReviewQuestionDto,
  ) {
    return this.progressService.updateProgress(
      user.id,
      reviewDto.questionId,
      reviewDto.wasCorrect,
    );
  }

  @Get('question/:questionId')
  @ApiOperation({ summary: 'Obtener progreso de una pregunta específica' })
  @ApiResponse({ status: 200, description: 'Progreso de la pregunta' })
  getQuestionProgress(
    @CurrentUser() user: any,
    @Param('questionId') questionId: string,
  ) {
    return this.progressService.findByQuestion(user.id, +questionId);
  }
}
