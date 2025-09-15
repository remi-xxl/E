import {
  Controller,
  Get,
  ParseIntPipe,
  UseGuards,
  Param,
  Patch,
  Body,
} from '@nestjs/common';
import { UserService } from './user.service';
import { GetUser } from './decorators/get-user.decorator';
import { Role, type User } from '@prisma/client';
import { JwtGuard } from 'src/auth/guard';
import { RolesGuard } from 'src/auth/guard/role.guard';
import { Roles } from './decorators';

@UseGuards(JwtGuard)
@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}
  @Get('me')
  getMe(@GetUser() user: User) {
    return user;
  }

  //ADMIN
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('allusers')
  getall() {
    return this.userService.getAll();
  }
  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.getById(id);
  }
  @Patch(':id/role')
  updateRole(@Param('id', ParseIntPipe) id: number, @Body('role') role: Role) {
    return this.userService.updateRole(id, role);
  }
  @Get('/stats')
  stats() {
    return this.userService.stats();
  }
}
