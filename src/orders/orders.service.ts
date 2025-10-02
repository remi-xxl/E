/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}
  async checkout(userId: string) {
    const cartItems = await this.prisma.cart.findMany({
      where: { userId },
      include: { product: true },
    });
    if (!cartItems.length) throw new NotFoundException('cart is empty ');

    // const order = await this.prisma.order.create({
    //     data: {
    //         userId,
    //         item: {
    //             create: cartItems.map((item) =>{

    //             })
    //         }
    //     },
    //   });
  }

  async getUserOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { item: { include: { product: true } } },
    });
  }
  async getAllOrders() {
    return this.prisma.order.findMany({ 
      include: { item: { include: { product: true } } },
    });
  }
}
