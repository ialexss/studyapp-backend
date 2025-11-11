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
import { User } from '../../../users/entities/user.entity';
import { Topic } from '../../topics/entities/topic.entity';
import { SessionAnswer } from './session-answer.entity';

export enum StudyMode {
  FLASHCARD = 'flashcard',
  EXAM = 'exam',
  QUICK_REVIEW = 'quick-review',
}

@Entity('study_sessions')
export class StudySession {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  topicId: number;

  @ManyToOne(() => Topic)
  @JoinColumn({ name: 'topicId' })
  topic: Topic;

  @Column({
    type: 'enum',
    enum: StudyMode,
    default: StudyMode.FLASHCARD,
  })
  mode: StudyMode;

  @Column({ type: 'timestamp' })
  startedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  endedAt: Date;

  @Column({ default: 0 })
  duration: number;

  @Column({ default: 0 })
  questionsReviewed: number;

  @Column({ default: 0 })
  questionsCorrect: number;

  @Column({ default: 0 })
  questionsIncorrect: number;

  @Column({ default: false })
  isCompleted: boolean;

  @OneToMany(() => SessionAnswer, (answer) => answer.session)
  answers: SessionAnswer[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
