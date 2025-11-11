import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Topic } from '../../topics/entities/topic.entity';
import { UserProgress } from '../../user-progress/entities/user-progress.entity';
import { SessionAnswer } from 'src/study/study-sessions/entities/session-answer.entity';

export enum QuestionDifficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}

@Entity('questions')
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  topicId: number;

  @Column({ nullable: true })
  userId: number;

  @ManyToOne(() => Topic, (topic) => topic.questions, { eager: true })
  @JoinColumn({ name: 'topicId' })
  topic: Topic;

  @Column({ type: 'text' })
  question: string;

  @Column({ type: 'text' })
  answer: string;

  @Column({ type: 'json', nullable: true })
  keyPoints: string[];

  @Column({
    type: 'enum',
    enum: QuestionDifficulty,
    default: QuestionDifficulty.MEDIUM,
  })
  difficulty: QuestionDifficulty;

  @Column({ type: 'json', nullable: true })
  tags: string[];

  @Column({ default: false })
  isQuickReview: boolean;

  @Column({ default: 0 })
  order: number;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => UserProgress, (progress) => progress.question)
  userProgress: UserProgress[];

  @OneToMany(() => SessionAnswer, (answer) => answer.question)
  sessionAnswers: SessionAnswer[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
