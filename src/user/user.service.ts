import { Injectable, NotFoundException } from '@nestjs/common';
import { Role } from 'generated/prisma';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}
  async getAll() {
    return this.prisma.user.findMany({
      select: { id: true, email: true, role: true },
      orderBy: { id: 'desc' },
    });
  }

  async getById(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not Found');
    return user;
  }
  async updateRole(id: number, role: Role) {
    const user = await this.prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, email: true, role: true },
    });
    return user;
  }
  async remove(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }
  async stats() {
    return this.prisma.user.groupBy({
      by: ['role'],
      _count: { role: true },
    });
  }
}
