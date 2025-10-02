import { PartialType } from '@nestjs/mapped-types';
import { CreateCategoryDto } from './createCategory.dto';

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}

//partialtype help in dto by not always requiring all fields in the dto