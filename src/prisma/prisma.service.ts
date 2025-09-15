import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from 'generated/prisma';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor(config: ConfigService) {
    super({
      datasources: { db: { url: config.get<string>('DATABASE_URL') } },
    });
  }

  async onModuleInit() {
    await this.$connect();
  }
  async enableShutdownHooks(app: INestApplication) {
    // Suppress TS type issue – Prisma does support "beforeExit"
    (this as any).$on('beforeExit', async () => {
      await app.close();
    });
  }

  async cleanDb() {
    return this.$transaction([
      this.user.deleteMany(),
      this.jobReport.deleteMany(),
    ]);
  }
}
