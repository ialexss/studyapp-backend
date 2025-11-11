import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudySession } from './entities/study-session.entity';
import { SessionAnswer } from './entities/session-answer.entity';
import { UserProgressService } from '../user-progress/user-progress.service';

@Injectable()
export class StudySessionsService {
  constructor(
    @InjectRepository(StudySession)
    private readonly sessionRepository: Repository<StudySession>,
    @InjectRepository(SessionAnswer)
    private readonly answerRepository: Repository<SessionAnswer>,
    private readonly progressService: UserProgressService,
  ) {}

  async create(userId: number, topicId: number, mode: string): Promise<StudySession> {
    const session = this.sessionRepository.create({
      userId,
      topicId,
      mode: mode as any,
      startedAt: new Date(),
    });

    return this.sessionRepository.save(session);
  }

  async findByUser(userId: number): Promise<StudySession[]> {
    return this.sessionRepository.find({
      where: { userId },
      relations: ['topic'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<StudySession | null> {
    return this.sessionRepository.findOne({
      where: { id },
      relations: ['topic', 'answers', 'answers.question'],
    });
  }

  async addAnswer(
    sessionId: number,
    questionId: number,
    wasCorrect: boolean,
    userAnswer?: string,
    audioUrl?: string,
    timeSpent?: number,
  ): Promise<SessionAnswer> {
    const session = await this.sessionRepository.findOne({
      where: { id: sessionId },
    });

    if (!session) {
      throw new Error('Session not found');
    }

    const answer = this.answerRepository.create({
      sessionId,
      questionId,
      wasCorrect,
      userAnswer,
      audioUrl,
      timeSpent: timeSpent || 0,
      answeredAt: new Date(),
    });

    await this.answerRepository.save(answer);

    // Update session stats
    session.questionsReviewed++;
    if (wasCorrect) {
      session.questionsCorrect++;
    } else {
      session.questionsIncorrect++;
    }
    await this.sessionRepository.save(session);

    // Update user progress with SM-2
    await this.progressService.updateProgress(
      session.userId,
      questionId,
      wasCorrect,
    );

    // Note: Streak is updated only when session ends, not on each answer

    return answer;
  }

  async endSession(id: number): Promise<StudySession> {
    const session = await this.sessionRepository.findOne({ where: { id } });

    if (!session) {
      throw new Error('Session not found');
    }

    session.endedAt = new Date();
    session.duration = Math.floor(
      (session.endedAt.getTime() - session.startedAt.getTime()) / 1000,
    );
    session.isCompleted = true;

    // Update streak only once when session ends
    await this.progressService.updateStreak(session.userId);

    return this.sessionRepository.save(session);
  }
}
