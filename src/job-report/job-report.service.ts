import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateJobReportDto } from './dto/create-job-repoort.dto';

@Injectable()
export class JobReportService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateJobReportDto, userId: number) {
    return this.prisma.jobReport.create({
      data: {
        title: dto.title,
        // report: dto.report,
        userId,
        // photoUrl: dto.photoUrl ?? null,
        // status: 'PENDING',
      },
    });
  }
}
