import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';
import { Roles } from 'src/auth/role';
import { RolesGuard } from 'src/auth/role/roles.guard';
import { jwtGuard } from 'src/auth/guard';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly svc: CategoriesService) {}

  @Get()
  findALl() {
    return this.svc.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @UseGuards(RolesGuard, jwtGuard)
  @Roles('ADMIN', 'VENDOR')
  @Post()
  create(@Body() dto: CreateCategoryDto) {
    return this.svc.create(dto);
  }

  @UseGuards(RolesGuard, jwtGuard)
  @Roles('ADMIN', 'VENDOR')
  @Patch()
  update(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.svc.Update(id, dto);
  }

  @UseGuards(RolesGuard, jwtGuard)
  @Roles('ADMIN', 'VENDOR')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }
}
