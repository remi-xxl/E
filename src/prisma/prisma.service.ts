import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client/edge';

@Injectable()
export class PrismaService extends PrismaClient {
  payment: any;
  cartItem: any;

  constructor(config: ConfigService) {
    super({
      datasources: {
        db: {
          url: config.get<string>('DATABASE_URL'),
        },
      },
    });
  }

  async cleanDB() {
    await this.$transaction([
      this.payment.deleteMany(),
      this.orderItem.deleteMany(),
      this.orderItem.deleteMany(),
      this.cartItem.deleteMany(),
      this.cart.deleteMany(),
      this.product.deleteMany(),
      this.category.deleteMany(),
      this.user.deleteMany(),
    ]);
  }
}
