import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { Permission } from '../../permissions/entities/permission.entity';
import { Role } from '../../roles/entities/role.entity';
import { User } from '../../users/entities/user.entity';
import { permissionsSeed } from './permissions.seed';
import { rolesSeed } from './roles.seed';
import { usersSeed } from './users.seed';
import { seedStudyData } from './study.seed';

@Injectable()
export class SeederService {
  private readonly logger = new Logger(SeederService.name);

  constructor(
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private dataSource: DataSource,
  ) {}

  async seed() {
    this.logger.log('🌱 Iniciando seeding de la base de datos...');

    try {
      await this.seedPermissions();
      await this.seedRoles();
      await this.seedUsers();
      await seedStudyData(this.dataSource);

      this.logger.log('✅ Seeding completado exitosamente!');
    } catch (error) {
      this.logger.error('❌ Error durante el seeding:', error.message);
      throw error;
    }
  }

  private async seedPermissions() {
    this.logger.log('📋 Seeding permisos...');

    for (const permissionData of permissionsSeed) {
      const existingPermission = await this.permissionRepository.findOne({
        where: { name: permissionData.name },
      });

      if (!existingPermission) {
        const permission = this.permissionRepository.create(permissionData);
        await this.permissionRepository.save(permission);
        this.logger.log(`  ✓ Permiso creado: ${permissionData.name}`);
      } else {
        this.logger.log(`  - Permiso ya existe: ${permissionData.name}`);
      }
    }

    this.logger.log(`✅ ${permissionsSeed.length} permisos procesados`);
  }

  private async seedRoles() {
    this.logger.log('👥 Seeding roles...');

    for (const roleData of rolesSeed) {
      const existingRole = await this.roleRepository.findOne({
        where: { name: roleData.name },
        relations: ['permissions'],
      });

      if (!existingRole) {
        // Buscar los permisos por nombre
        const permissions = await Promise.all(
          roleData.permissions.map((permName) =>
            this.permissionRepository.findOne({ where: { name: permName } }),
          ),
        );

        const validPermissions = permissions.filter((p) => p !== null);

        const role = this.roleRepository.create({
          name: roleData.name,
          description: roleData.description,
          permissions: validPermissions,
        });

        await this.roleRepository.save(role);
        this.logger.log(
          `  ✓ Rol creado: ${roleData.name} (${validPermissions.length} permisos)`,
        );
      } else {
        this.logger.log(`  - Rol ya existe: ${roleData.name}`);
      }
    }

    this.logger.log(`✅ ${rolesSeed.length} roles procesados`);
  }

  private async seedUsers() {
    this.logger.log('👤 Seeding usuarios...');

    for (const userData of usersSeed) {
      const existingUser = await this.userRepository.findOne({
        where: { email: userData.email },
      });

      if (!existingUser) {
        // Hash de la contraseña
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        // Buscar los roles por nombre
        const roles = await Promise.all(
          userData.roles.map((roleName) =>
            this.roleRepository.findOne({ where: { name: roleName } }),
          ),
        );

        const validRoles = roles.filter((r) => r !== null);

        const user = this.userRepository.create({
          email: userData.email,
          password: hashedPassword,
          firstName: userData.firstName,
          lastName: userData.lastName,
          roles: validRoles,
        });

        await this.userRepository.save(user);
        this.logger.log(
          `  ✓ Usuario creado: ${userData.email} (${validRoles.length} roles)`,
        );
      } else {
        this.logger.log(`  - Usuario ya existe: ${userData.email}`);
      }
    }

    this.logger.log(`✅ ${usersSeed.length} usuarios procesados`);
  }

  async clear() {
    this.logger.warn('🗑️  Limpiando base de datos...');

    try {
      // Orden importante: primero usuarios, luego roles, luego permisos
      await this.userRepository.delete({});
      this.logger.log('  ✓ Usuarios eliminados');

      await this.roleRepository.delete({});
      this.logger.log('  ✓ Roles eliminados');

      await this.permissionRepository.delete({});
      this.logger.log('  ✓ Permisos eliminados');

      this.logger.log('✅ Base de datos limpiada');
    } catch (error) {
      this.logger.error('❌ Error al limpiar la base de datos:', error.message);
      throw error;
    }
  }

  async reset() {
    this.logger.warn('🔄 Reseteando base de datos...');
    await this.clear();
    await this.seed();
    this.logger.log('✅ Base de datos reseteada completamente');
  }
}

