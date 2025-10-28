import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Permission } from './entities/permission.entity';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  async create(createPermissionDto: CreatePermissionDto): Promise<Permission> {
    const existingPermission = await this.permissionRepository.findOne({
      where: { name: createPermissionDto.name },
    });

    if (existingPermission) {
      throw new ConflictException(
        `El permiso con nombre "${createPermissionDto.name}" ya existe`,
      );
    }

    const permission = this.permissionRepository.create(createPermissionDto);
    return await this.permissionRepository.save(permission);
  }

  async findAll(): Promise<Permission[]> {
    return await this.permissionRepository.find({
      order: { name: 'ASC' },
    });
  }

  async findAllActive(): Promise<Permission[]> {
    return await this.permissionRepository.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Permission> {
    const permission = await this.permissionRepository.findOne({
      where: { id },
      relations: ['roles'],
    });

    if (!permission) {
      throw new NotFoundException(`Permiso con ID ${id} no encontrado`);
    }

    return permission;
  }

  async findByName(name: string): Promise<Permission> {
    const permission = await this.permissionRepository.findOne({
      where: { name },
    });

    if (!permission) {
      throw new NotFoundException(
        `Permiso con nombre "${name}" no encontrado`,
      );
    }

    return permission;
  }

  async findByResourceAndAction(
    resource: string,
    action: string,
  ): Promise<Permission[]> {
    return await this.permissionRepository.find({
      where: { resource, action, isActive: true },
    });
  }

  async update(
    id: number,
    updatePermissionDto: UpdatePermissionDto,
  ): Promise<Permission> {
    const permission = await this.findOne(id);

    if (
      updatePermissionDto.name &&
      updatePermissionDto.name !== permission.name
    ) {
      const existingPermission = await this.permissionRepository.findOne({
        where: { name: updatePermissionDto.name },
      });

      if (existingPermission) {
        throw new ConflictException(
          `El permiso con nombre "${updatePermissionDto.name}" ya existe`,
        );
      }
    }

    Object.assign(permission, updatePermissionDto);
    return await this.permissionRepository.save(permission);
  }

  async remove(id: number): Promise<void> {
    const permission = await this.findOne(id);

    if (permission.roles && permission.roles.length > 0) {
      throw new BadRequestException(
        `No se puede eliminar el permiso porque está asignado a ${permission.roles.length} rol(es)`,
      );
    }

    await this.permissionRepository.remove(permission);
  }

  async findByIds(ids: number[]): Promise<Permission[]> {
    if (!ids || ids.length === 0) {
      return [];
    }

    return await this.permissionRepository.findBy({ id: In(ids) });
  }
}

