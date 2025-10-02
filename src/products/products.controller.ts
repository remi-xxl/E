import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { QueryProductsDto } from './dto/query-products.dto';

@Controller('products')
export class ProductsController {
    constructor( private readonly svc: ProductsService ) {}

    @Get()
    findAll(@Query() query: QueryProductsDto) {
        return this.svc.findAll(query);
    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.svc.findOne(id);

    }

}
