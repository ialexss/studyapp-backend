import { DataSource } from 'typeorm';
import { Topic } from '../../study/topics/entities/topic.entity';
import { Question } from '../../study/questions/entities/question.entity';
import { Permission } from '../../permissions/entities/permission.entity';
import { studyTopics, studyQuestions, studyPermissions } from './study-data';

export async function seedStudyData(dataSource: DataSource): Promise<void> {
  const topicRepository = dataSource.getRepository(Topic);
  const questionRepository = dataSource.getRepository(Question);
  const permissionRepository = dataSource.getRepository(Permission);

  console.log('🌱 Seeding study permissions...');
  
  // Crear permisos de estudio
  for (const permData of studyPermissions) {
    const existingPerm = await permissionRepository.findOne({
      where: { name: permData.name },
    });

    if (!existingPerm) {
      const permission = permissionRepository.create(permData);
      await permissionRepository.save(permission);
      console.log(`✅ Permission created: ${permData.name}`);
    }
  }

  console.log('🌱 Seeding study topics and questions...');

  // Crear temas y preguntas
  for (const topicData of studyTopics) {
    let topic = await topicRepository.findOne({
      where: { name: topicData.name },
    });

    if (!topic) {
      topic = topicRepository.create(topicData);
      await topicRepository.save(topic);
      console.log(`✅ Topic created: ${topic.name}`);
    }

    // Crear preguntas para este tema
    const questions = studyQuestions[topic.name] || [];
    
    for (const questionData of questions) {
      const existingQuestion = await questionRepository.findOne({
        where: { 
          topicId: topic.id,
          question: questionData.question,
        },
      });

      if (!existingQuestion) {
        const question = questionRepository.create({
          ...questionData,
          topicId: topic.id,
        });
        await questionRepository.save(question);
        console.log(`  ✅ Question created: ${questionData.question.substring(0, 50)}...`);
      }
    }
  }

  console.log('✅ Study data seeding completed!');
}
