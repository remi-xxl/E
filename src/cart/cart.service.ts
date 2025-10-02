import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddToCartDto } from './dto';
@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async addToCart(userId: string, dto: AddToCartDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
    });
    if (!product) {
      throw new NotFoundException(`product not found`);
    }
    const existing = await this.prisma.cart.findFirst({
      where: { userId, productId: dto.productId },
    });
    if (existing) {
      return this.prisma.cart.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + dto.quantity },
      });
    }
  }
  async getUserCart(userId: string) {
    return this.prisma.cart.findMany({
      where: { userId },
      include: { product: true },
    });
  }
  async removeFromCart(userId: string, cartId: string) {
    const cartItem = await this.prisma.cart.findUnique({
      where: { id: cartId },
    });
    if (!cartItem || cartItem.userId !== userId) {
      throw new NotFoundException('cart item not found ');
    }
  }
  async clearCart(userId: string) {
    return this.prisma.cart.deleteMany({
      where: { userId },
    });
  }
}
