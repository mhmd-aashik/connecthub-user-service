import {
  Controller,
  Get,
  Inject,
  ServiceUnavailableException,
} from '@nestjs/common';
import { sql } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Controller()
export class AppController {
  constructor(
    @Inject('DATABASE')
    private readonly db: NodePgDatabase,
  ) {}

  @Get()
  getHello() {
    return {
      application: 'ConnectHub',
      service: 'user-service',
      version: '1.0.3',
    };
  }

  @Get('health')
  health() {
    return {
      status: 'ok',
      service: 'user-service',
      timestamp: new Date().toISOString(),
    };
  }
  @Get('ready')
  async readiness() {
    try {
      await this.db.execute(sql`SELECT 1`);

      return {
        status: 'ready',
        database: 'connected',
      };
    } catch {
      throw new ServiceUnavailableException('Database unavailable');
    }
  }
}
