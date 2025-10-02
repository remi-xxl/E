import {
  Body,
  Controller,
  Post,
  Req,
  Get,
  Delete,
  Param,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}
  @Post()
  addToCart(@Req() req, @Body() dto: AddToCartDto) {
    return this.cartService.addToCart(req.user.id, dto);
  }
  @Get()
  getUserCart(@Req() req) {
    return this.cartService.getUserCart(req.user.id);
  }
  @Delete(':id')
  removeFromCart(@Req() req, @Param('id') id: string) {
    return this.cartService.removeFromCart(req.user.id, id);
  }
  @Delete()
  clearCart(@Req() req) {
    return this.cartService.clearCart(req.user.id);
  }
}
