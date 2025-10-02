import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { RolesGuard } from 'src/auth/role/roles.guard';
import { Roles } from 'src/auth/role';
import { jwtGuard } from 'src/auth/guard';

@Controller('user')
export class UserController {
  constructor(private readonly svc: UserService) {}

  @Get('profile')
  getProfile(@Req() req) {
    return this.svc.getProfile(req.user.id);
  }

  @UseGuards(RolesGuard, jwtGuard)
  @Roles('ADMIN')
  @Get()
  getAllUser() {
    return this.svc.getAllUser();
  }
}
