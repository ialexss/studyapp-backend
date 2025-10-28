import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity';
import { Role } from '../roles/entities/role.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        `El usuario con email "${createUserDto.email}" ya existe`,
      );
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = this.userRepository.create({
      email: createUserDto.email,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      password: hashedPassword,
      isActive: createUserDto.isActive ?? true,
    });

    if (createUserDto.roleIds && createUserDto.roleIds.length > 0) {
      const roles = await this.roleRepository.findBy({
        id: In(createUserDto.roleIds),
      });

      if (roles.length !== createUserDto.roleIds.length) {
        throw new BadRequestException('Uno o más roles no son válidos');
      }

      user.roles = roles;
    }

    return await this.userRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return await this.userRepository.find({
      relations: ['roles', 'roles.permissions'],
      order: { email: 'ASC' },
    });
  }

  async findAllActive(): Promise<User[]> {
    return await this.userRepository.find({
      where: { isActive: true },
      relations: ['roles', 'roles.permissions'],
      order: { email: 'ASC' },
    });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['roles', 'roles.permissions'],
    });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions'],
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: updateUserDto.email },
      });

      if (existingUser) {
        throw new ConflictException(
          `El usuario con email "${updateUserDto.email}" ya existe`,
        );
      }
    }

    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    if (updateUserDto.roleIds !== undefined) {
      if (updateUserDto.roleIds.length > 0) {
        const roles = await this.roleRepository.findBy({
          id: In(updateUserDto.roleIds),
        });

        if (roles.length !== updateUserDto.roleIds.length) {
          throw new BadRequestException('Uno o más roles no son válidos');
        }

        user.roles = roles;
      } else {
        user.roles = [];
      }
    }

    Object.assign(user, {
      email: updateUserDto.email,
      firstName: updateUserDto.firstName,
      lastName: updateUserDto.lastName,
      password: updateUserDto.password || user.password,
      isActive: updateUserDto.isActive,
    });

    return await this.userRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
  }

  async updateLastLogin(userId: number): Promise<void> {
    await this.userRepository.update(userId, {
      lastLogin: new Date(),
    });
  }

  async addRolesToUser(userId: number, roleIds: number[]): Promise<User> {
    const user = await this.findOne(userId);

    const roles = await this.roleRepository.findBy({ id: In(roleIds) });

    if (roles.length !== roleIds.length) {
      throw new BadRequestException('Uno o más roles no son válidos');
    }

    const existingRoleIds = user.roles.map((r) => r.id);
    const newRoles = roles.filter((r) => !existingRoleIds.includes(r.id));

    user.roles = [...user.roles, ...newRoles];

    return await this.userRepository.save(user);
  }

  async removeRolesFromUser(userId: number, roleIds: number[]): Promise<User> {
    const user = await this.findOne(userId);

    user.roles = user.roles.filter((r) => !roleIds.includes(r.id));

    return await this.userRepository.save(user);
  }

  async hasPermission(userId: number, permissionName: string): Promise<boolean> {
    const user = await this.findOne(userId);

    if (!user.isActive) {
      return false;
    }

    for (const role of user.roles) {
      if (!role.isActive) {
        continue;
      }

      const hasPermission = role.permissions.some(
        (p) => p.name === permissionName && p.isActive,
      );

      if (hasPermission) {
        return true;
      }
    }

    return false;
  }

  async hasRole(userId: number, roleName: string): Promise<boolean> {
    const user = await this.findOne(userId);

    if (!user.isActive) {
      return false;
    }

    return user.roles.some((r) => r.name === roleName && r.isActive);
  }

  async getUserPermissions(userId: number): Promise<string[]> {
    const user = await this.findOne(userId);

    if (!user.isActive) {
      return [];
    }

    const permissionsSet = new Set<string>();

    for (const role of user.roles) {
      if (role.isActive) {
        role.permissions.forEach((p) => {
          if (p.isActive) {
            permissionsSet.add(p.name);
          }
        });
      }
    }

    return Array.from(permissionsSet);
  }
}
