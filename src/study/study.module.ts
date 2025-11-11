import { Module } from '@nestjs/common';
import { TopicsModule } from './topics/topics.module';
import { QuestionsModule } from './questions/questions.module';
import { UserProgressModule } from './user-progress/user-progress.module';
import { StudySessionsModule } from './study-sessions/study-sessions.module';
import { StatisticsModule } from './statistics/statistics.module';

@Module({
  imports: [
    TopicsModule,
    QuestionsModule,
    UserProgressModule,
    StudySessionsModule,
    StatisticsModule,
  ],
})
export class StudyModule {}
