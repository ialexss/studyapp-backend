import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserProgress } from '../user-progress/entities/user-progress.entity';
import { UserStreak } from '../user-progress/entities/user-streak.entity';
import { StudySession } from '../study-sessions/entities/study-session.entity';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UserProgress, UserStreak, StudySession])],
  controllers: [StatisticsController],
  providers: [StatisticsService],
  exports: [StatisticsService],
})
export class StatisticsModule {}
