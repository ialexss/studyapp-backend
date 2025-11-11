import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../../users/entities/user.entity';
import { Question } from '../../questions/entities/question.entity';

@Entity('user_progress')
@Index(['userId', 'questionId'], { unique: true })
export class UserProgress {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  questionId: number;

  @ManyToOne(() => Question, (question) => question.userProgress)
  @JoinColumn({ name: 'questionId' })
  question: Question;

  // Spaced Repetition (SM-2) Algorithm
  @Column({ type: 'decimal', precision: 3, scale: 2, default: 2.5 })
  easeFactor: number;

  @Column({ default: 0 })
  interval: number;

  @Column({ default: 0 })
  repetitions: number;

  @Column({ type: 'date', nullable: true })
  nextReviewDate: Date;

  // Statistics
  @Column({ default: 0 })
  timesReviewed: number;

  @Column({ default: 0 })
  timesCorrect: number;

  @Column({ default: 0 })
  timesIncorrect: number;

  @Column({ type: 'timestamp', nullable: true })
  lastReviewedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
