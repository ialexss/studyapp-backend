import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { StatisticsService } from './statistics.service';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@ApiTags('Statistics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('statistics')
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get('overview')
  @ApiOperation({ summary: 'Obtener resumen general de estadísticas' })
  @ApiResponse({ status: 200, description: 'Estadísticas generales del usuario' })
  getOverview(@CurrentUser() user: any) {
    return this.statisticsService.getOverview(user.id);
  }

  @Get('difficult')
  @ApiOperation({ summary: 'Obtener preguntas más difíciles' })
  @ApiQuery({ name: 'limit', required: false, description: 'Número de preguntas a retornar', example: 10 })
  @ApiResponse({ status: 200, description: 'Lista de preguntas más difíciles' })
  getDifficultQuestions(
    @CurrentUser() user: any,
    @Query('limit') limit?: string,
  ) {
    return this.statisticsService.getDifficultQuestions(
      user.id,
      limit ? +limit : 10,
    );
  }

  @Get('by-topic')
  @ApiOperation({ summary: 'Obtener estadísticas por tema' })
  @ApiResponse({ status: 200, description: 'Estadísticas agrupadas por tema' })
  getByTopic(@CurrentUser() user: any) {
    return this.statisticsService.getByTopic(user.id);
  }
}
