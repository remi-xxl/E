import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { QueryProductsDto } from './dto/query-products.dto';

@Injectable()
export class ProductsService {
    constructor( private prisma: PrismaService) {}
    async create(dto: CreateProductDto) {
      const category = await this.prisma.category.findUnique({ where: {id: dto.categoryId}
        })
        if(!category)throw new BadRequestException('invalid category ') 

      return this.prisma.product.create({
        data: {
            title: dto.title,
            description: dto.description,
            price: dto.price,
            stock: dto.stock,
            imageUrl: dto.imageUrl,
            sku: dto.sku,
            category: { connect: { id: dto.categoryId } },
        },
        include: { category: true },
      })
    }

  async findAll(query: QueryProductsDto) {
  const page = query.page ?? 1;
  const limit = Math.min(query.limit ?? 10, 100);
  const skip = (page -1) * limit;

  const where: any = {};
  if(query.q) {
    where.OR = [
      { title: { contains: query.q, mode: 'insensitive' } },
      { description: { contains: query.q, mode: 'insensitive' } },
    ];
  }
  if(query.categoryId) where.categoryId = query.categoryId;

  const [items, total] = await this.prisma.$transaction([
    this.prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { category: true },
    }),
    this.prisma.product.count({ where }),
  ]);
  return {
    items,
    meta: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    }
  }
  }
  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: {id},
      include: {category: true,},
    })
    if(!product) {
      throw new NotFoundException(`product with id ${id}"not found `);
    
    }
    return product;
  }
}
