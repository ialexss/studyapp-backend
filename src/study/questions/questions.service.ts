import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Question } from './entities/question.entity';

@Injectable()
export class QuestionsService {
  constructor(
    @InjectRepository(Question)
    private readonly questionRepository: Repository<Question>,
  ) {}

  async findAll(): Promise<Question[]> {
    return this.questionRepository.find({
      where: { isActive: true },
      order: { order: 'ASC' },
    });
  }

  async findByTopic(topicId: number): Promise<Question[]> {
    return this.questionRepository.find({
      where: { topicId, isActive: true },
      order: { order: 'ASC' },
    });
  }

  async findQuickReview(): Promise<Question[]> {
    return this.questionRepository.find({
      where: { isQuickReview: true, isActive: true },
      order: { order: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Question | null> {
    return this.questionRepository.findOne({
      where: { id, isActive: true },
    });
  }

  async create(data: Partial<Question>, userId?: number): Promise<Question> {
    const questionData: any = {
      ...data,
      userId: userId || undefined,
    };
    const question = this.questionRepository.create(questionData);
    const saved = await this.questionRepository.save(question);
    return Array.isArray(saved) ? saved[0] : saved;
  }

  async bulkCreate(topicId: number, questions: Partial<Question>[], userId?: number): Promise<Question[]> {
    const questionsData = questions.map((q, index) => ({
      ...q,
      topicId,
      userId: userId || undefined,
      order: q.order !== undefined ? q.order : index,
    }));

    const createdQuestions = this.questionRepository.create(questionsData as any);
    return this.questionRepository.save(createdQuestions);
  }

  async update(id: number, data: Partial<Question>, userId?: number): Promise<Question | null> {
    const question = await this.questionRepository.findOne({ where: { id } });
    if (!question) return null;
    
    if (question.userId && question.userId !== userId) {
      throw new Error('No tienes permiso para editar esta pregunta');
    }

    await this.questionRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number, userId?: number): Promise<void> {
    const question = await this.questionRepository.findOne({ where: { id } });
    if (!question) return;
    
    if (question.userId && question.userId !== userId) {
      throw new Error('No tienes permiso para eliminar esta pregunta');
    }

    await this.questionRepository.update(id, { isActive: false });
  }

  async findMyQuestions(userId: number): Promise<Question[]> {
    return this.questionRepository.find({
      where: { userId, isActive: true },
      order: { order: 'ASC' },
    });
  }
}
