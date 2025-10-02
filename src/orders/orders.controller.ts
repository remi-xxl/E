import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { jwtGuard } from 'src/auth/guard';
import { OrdersService } from './orders.service';
import { RolesGuard } from 'src/auth/role/roles.guard';
import { Roles } from 'src/auth/role';

@Controller('orders')
@UseGuards(jwtGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}
  @Get('me')
  getUserOrders(@Req() req) {
    return this.ordersService.getUserOrders(req.user.id);
  }
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Get()
  getAllOrders() {
    return this.ordersService.getAllOrders();
  }
}
