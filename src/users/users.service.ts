import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { UsersRepository } from './users.repository.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}

  async create(dto: CreateUserDto) {
    try {
      return await this.repository.create(dto);
    } catch (error) {
      const err = error as {
        code?: string;
        cause?: { code?: string };
      };

      if (err.code === '23505' || err.cause?.code === '23505') {
        throw new ConflictException('User already exists');
      }

      throw error;
    }
  }

  async findById(id: string) {
    const user = await this.repository.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByUsername(username: string) {
    const user = await this.repository.findByUsername(username);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.repository.update(id, dto);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
