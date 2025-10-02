import { Injectable, NotImplementedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateCategoryDto) {
    return this.prisma.category.create({
      data: {
        name: dto.name,
      },
    });
  }
  async findAll() {
    return this.prisma.category.findMany({
      include: {
        products: {
          select: { id: true, title: true, price: true },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: {
        products: true,
      },
    });
    if (!category) {
      throw new NotImplementedException(`category with id ${id} " not found`);
    }
    return category;
  }
  async Update(id: string, dto: UpdateCategoryDto) {
    return this.prisma.category.update({
      where: { id },
      data: dto,
    });
  }
  async remove(id: string) {
    return this.prisma.category.delete({
      where: { id },
    });
  }
}
