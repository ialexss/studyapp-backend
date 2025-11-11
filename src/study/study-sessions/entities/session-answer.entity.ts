import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { StudySession } from './study-session.entity';
import { Question } from '../../questions/entities/question.entity';

@Entity('session_answers')
export class SessionAnswer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  sessionId: number;

  @ManyToOne(() => StudySession, (session) => session.answers)
  @JoinColumn({ name: 'sessionId' })
  session: StudySession;

  @Column()
  questionId: number;

  @ManyToOne(() => Question, (question) => question.sessionAnswers)
  @JoinColumn({ name: 'questionId' })
  question: Question;

  @Column({ type: 'text', nullable: true })
  userAnswer: string;

  @Column({ length: 255, nullable: true })
  audioUrl: string;

  @Column()
  wasCorrect: boolean;

  @Column({ default: 0 })
  timeSpent: number;

  @Column({ type: 'timestamp' })
  answeredAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}
