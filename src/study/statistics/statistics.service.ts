import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserProgress } from '../user-progress/entities/user-progress.entity';
import { UserStreak } from '../user-progress/entities/user-streak.entity';
import { StudySession } from '../study-sessions/entities/study-session.entity';

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(UserProgress)
    private readonly progressRepository: Repository<UserProgress>,
    @InjectRepository(UserStreak)
    private readonly streakRepository: Repository<UserStreak>,
    @InjectRepository(StudySession)
    private readonly sessionRepository: Repository<StudySession>,
  ) {}

  async getOverview(userId: number) {
    const [progress, streak, sessions] = await Promise.all([
      this.progressRepository.find({ where: { userId } }),
      this.streakRepository.findOne({ where: { userId } }),
      this.sessionRepository.find({ where: { userId, isCompleted: true } }),
    ]);

    const totalQuestions = progress.length;
    const totalReviews = progress.reduce((sum, p) => sum + p.timesReviewed, 0);
    const totalCorrect = progress.reduce((sum, p) => sum + p.timesCorrect, 0);
    const totalIncorrect = progress.reduce(
      (sum, p) => sum + p.timesIncorrect,
      0,
    );
    const successRate =
      totalReviews > 0 ? (totalCorrect / totalReviews) * 100 : 0;
    
    // Count mastered questions (easeFactor >= 2.5)
    const totalMastered = progress.filter((p) => p.easeFactor >= 2.5).length;

    const totalStudyTime = sessions.reduce((sum, s) => sum + s.duration, 0);
    const totalSessions = sessions.length;

    return {
      totalQuestions,
      totalReviews,
      totalCorrect,
      totalIncorrect,
      successRate: Math.round(successRate * 100) / 100,
      totalMastered,
      currentStreak: streak?.currentStreak || 0,
      longestStreak: streak?.longestStreak || 0,
      totalStudyTime,
      totalSessions,
    };
  }

  async getDifficultQuestions(userId: number, limit = 10) {
    const progress = await this.progressRepository.find({
      where: { userId },
      relations: ['question', 'question.topic'],
      order: { timesIncorrect: 'DESC' },
      take: limit,
    });

    return progress.map((p) => ({
      question: p.question,
      timesReviewed: p.timesReviewed,
      timesCorrect: p.timesCorrect,
      timesIncorrect: p.timesIncorrect,
      successRate:
        p.timesReviewed > 0
          ? Math.round((p.timesCorrect / p.timesReviewed) * 100)
          : 0,
    }));
  }

  async getByTopic(userId: number) {
    const progress = await this.progressRepository.find({
      where: { userId },
      relations: ['question', 'question.topic'],
    });

    const byTopic = progress.reduce(
      (acc, p) => {
        const topicName = p.question.topic.name;
        if (!acc[topicName]) {
          acc[topicName] = {
            topicName,
            totalQuestions: 0,
            totalReviews: 0,
            totalCorrect: 0,
            totalIncorrect: 0,
          };
        }

        acc[topicName].totalQuestions++;
        acc[topicName].totalReviews += p.timesReviewed;
        acc[topicName].totalCorrect += p.timesCorrect;
        acc[topicName].totalIncorrect += p.timesIncorrect;

        return acc;
      },
      {} as Record<string, any>,
    );

    return Object.values(byTopic).map((topic: any) => ({
      ...topic,
      successRate:
        topic.totalReviews > 0
          ? Math.round((topic.totalCorrect / topic.totalReviews) * 100)
          : 0,
    }));
  }
}
