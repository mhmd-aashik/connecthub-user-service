import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';

import * as schema from '../database/schema/users.schema.js';
import { users, NewUser } from '../database/schema/users.schema.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UsersRepository {
  constructor(
    @Inject('DATABASE')
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: NewUser) {
    const [user] = await this.db.insert(users).values(data).returning();

    return user;
  }

  async findById(id: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return user;
  }

  async findByKeycloakId(keycloakId: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.keycloakId, keycloakId))
      .limit(1);

    return user;
  }

  async findByUsername(username: string) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.username, username))
      .limit(1);

    return user;
  }

  async update(id: string, data: UpdateUserDto) {
    const [user] = await this.db
      .update(users)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();

    return user;
  }
}
