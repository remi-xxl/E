import { Module } from '@nestjs/common';
import { AuthService } from './auth/auth.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from './prisma/prisma.module';
import { UserService } from './user/user.service';
import { UserController } from './user/user.controller';
import { UserModule } from './user/user.module';
import { JobReportService } from './job-report/job-report.service';
import { JobReportController } from './job-report/job-report.controller';
import { JobReportModule } from './job-report/job-report.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({}),
    AuthModule,
    PrismaModule,
    UserModule,
    JobReportModule,
  ],
  providers: [AuthService, UserService, JobReportService],
  controllers: [UserController, JobReportController],
})
export class AppModule {}
