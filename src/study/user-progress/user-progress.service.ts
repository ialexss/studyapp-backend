import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { UserProgress } from './entities/user-progress.entity';
import { UserStreak } from './entities/user-streak.entity';

@Injectable()
export class UserProgressService {
  constructor(
    @InjectRepository(UserProgress)
    private readonly progressRepository: Repository<UserProgress>,
    @InjectRepository(UserStreak)
    private readonly streakRepository: Repository<UserStreak>,
  ) {}

  async findByUser(userId: number): Promise<UserProgress[]> {
    return this.progressRepository.find({
      where: { userId },
      relations: ['question', 'question.topic'],
    });
  }

  async findDueToday(userId: number): Promise<UserProgress[]> {
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    return this.progressRepository.find({
      where: {
        userId,
        nextReviewDate: LessThanOrEqual(today),
      },
      relations: ['question', 'question.topic'],
    });
  }

  async findByQuestion(userId: number, questionId: number): Promise<UserProgress | null> {
    return this.progressRepository.findOne({
      where: { userId, questionId },
    });
  }

  async updateProgress(
    userId: number,
    questionId: number,
    wasCorrect: boolean,
  ): Promise<UserProgress> {
    let progress = await this.findByQuestion(userId, questionId);

    if (!progress) {
      progress = this.progressRepository.create({
        userId,
        questionId,
        easeFactor: 2.5,
        interval: 0,
        repetitions: 0,
        timesReviewed: 0,
        timesCorrect: 0,
        timesIncorrect: 0,
      });
    }

    // Ensure all numeric fields have valid values (protect against NaN, null, undefined)
    progress.easeFactor = isNaN(progress.easeFactor) || !progress.easeFactor ? 2.5 : progress.easeFactor;
    progress.interval = isNaN(progress.interval) || !progress.interval ? 0 : progress.interval;
    progress.repetitions = isNaN(progress.repetitions) || !progress.repetitions ? 0 : progress.repetitions;
    progress.timesReviewed = isNaN(progress.timesReviewed) || !progress.timesReviewed ? 0 : progress.timesReviewed;
    progress.timesCorrect = isNaN(progress.timesCorrect) || !progress.timesCorrect ? 0 : progress.timesCorrect;
    progress.timesIncorrect = isNaN(progress.timesIncorrect) || !progress.timesIncorrect ? 0 : progress.timesIncorrect;

    // Spaced Repetition SM-2 Algorithm
    if (wasCorrect) {
      progress.timesCorrect++;
      progress.repetitions++;

      if (progress.repetitions === 1) {
        progress.interval = 1;
      } else if (progress.repetitions === 2) {
        progress.interval = 6;
      } else {
        progress.interval = Math.round(progress.interval * progress.easeFactor);
      }

      progress.easeFactor = Math.min(2.5, progress.easeFactor + 0.1);
    } else {
      progress.timesIncorrect++;
      progress.repetitions = 0;
      progress.interval = 1;
      progress.easeFactor = Math.max(1.3, progress.easeFactor - 0.2);
    }

    // Final validation to ensure no NaN values after calculations
    if (isNaN(progress.easeFactor)) {
      console.error(`[Progress] easeFactor became NaN for user ${userId}, question ${questionId}. Resetting to 2.5`);
      progress.easeFactor = 2.5;
    }
    if (isNaN(progress.interval)) {
      console.error(`[Progress] interval became NaN for user ${userId}, question ${questionId}. Resetting to 0`);
      progress.interval = 0;
    }

    progress.timesReviewed++;
    progress.lastReviewedAt = new Date();

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + progress.interval);
    progress.nextReviewDate = nextDate;

    return this.progressRepository.save(progress);
  }

  async getUserStreak(userId: number): Promise<UserStreak> {
    let streak = await this.streakRepository.findOne({ where: { userId } });

    if (!streak) {
      streak = this.streakRepository.create({
        userId,
        currentStreak: 0,
        longestStreak: 0,
      });
    }

    return streak;
  }

  async updateStreak(userId: number): Promise<UserStreak> {
    const streak = await this.getUserStreak(userId);
    
    // Get today's date at midnight in local timezone
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // If already studied today, don't update
    if (streak.lastStudyDate) {
      const lastStudy = new Date(streak.lastStudyDate);
      const lastStudyDay = new Date(lastStudy.getFullYear(), lastStudy.getMonth(), lastStudy.getDate());
      
      const diffMs = today.getTime() - lastStudyDay.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      console.log(`[Streak] User ${userId} - Last study: ${lastStudyDay.toISOString()}, Today: ${today.toISOString()}, Diff: ${diffDays} days`);

      if (diffDays === 0) {
        // Same day, no change - return without saving
        console.log(`[Streak] User ${userId} - Already studied today, no update`);
        return streak;
      } else if (diffDays === 1) {
        // Consecutive day
        console.log(`[Streak] User ${userId} - Consecutive day, incrementing streak`);
        streak.currentStreak++;
      } else {
        // Streak broken
        console.log(`[Streak] User ${userId} - Streak broken (${diffDays} days gap), resetting to 1`);
        streak.currentStreak = 1;
      }
    } else {
      // First study
      console.log(`[Streak] User ${userId} - First study session`);
      streak.currentStreak = 1;
    }

    streak.longestStreak = Math.max(
      streak.longestStreak,
      streak.currentStreak,
    );
    streak.lastStudyDate = today;

    console.log(`[Streak] User ${userId} - Saving streak: current=${streak.currentStreak}, longest=${streak.longestStreak}, lastStudyDate=${today.toISOString()}`);
    return this.streakRepository.save(streak);
  }
}
