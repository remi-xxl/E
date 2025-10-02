import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateProductDto  {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    description: string;

    @IsNumber()
    price: number;

    @IsUUID()
    categoryId: string; 

    @IsOptional()
    sku?: string;

    @IsNumber()
    stock: number;

    @IsString()
    imageUrl: string;
}
