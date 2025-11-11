import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Topic } from './entities/topic.entity';

@Injectable()
export class TopicsService {
  constructor(
    @InjectRepository(Topic)
    private readonly topicRepository: Repository<Topic>,
  ) {}

  async findAll(userId?: number): Promise<Topic[]> {
    // Return public topics + user's private topics
    if (userId) {
      return this.topicRepository
        .createQueryBuilder('topic')
        .where('topic.isActive = :isActive', { isActive: true })
        .andWhere('(topic.userId IS NULL OR topic.userId = :userId OR topic.isPublic = :isPublic)', {
          userId,
          isPublic: true,
        })
        .orderBy('topic.order', 'ASC')
        .getMany();
    }
    
    // Only public topics for non-authenticated users
    return this.topicRepository.find({
      where: { isActive: true, userId: IsNull() },
      order: { order: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Topic | null> {
    return this.topicRepository.findOne({
      where: { id, isActive: true },
      relations: ['children', 'questions'],
    });
  }

  async findSubtopics(parentId: number): Promise<Topic[]> {
    return this.topicRepository.find({
      where: { parentId, isActive: true },
      order: { order: 'ASC' },
    });
  }

  async create(data: Partial<Topic>, userId?: number): Promise<Topic> {
    const topicData: any = {
      ...data,
      userId: userId || undefined,
    };
    const topic = this.topicRepository.create(topicData);
    const saved = await this.topicRepository.save(topic);
    return Array.isArray(saved) ? saved[0] : saved;
  }

  async update(id: number, data: Partial<Topic>, userId?: number): Promise<Topic | null> {
    // Only allow update if user owns the topic or it's a public topic
    const topic = await this.topicRepository.findOne({ where: { id } });
    if (!topic) return null;
    
    if (topic.userId && topic.userId !== userId) {
      throw new Error('No tienes permiso para editar este tema');
    }

    await this.topicRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number, userId?: number): Promise<void> {
    const topic = await this.topicRepository.findOne({ where: { id } });
    if (!topic) return;
    
    if (topic.userId && topic.userId !== userId) {
      throw new Error('No tienes permiso para eliminar este tema');
    }

    await this.topicRepository.update(id, { isActive: false });
  }

  async findMyTopics(userId: number): Promise<Topic[]> {
    return this.topicRepository.find({
      where: { userId, isActive: true },
      order: { order: 'ASC' },
    });
  }
}
