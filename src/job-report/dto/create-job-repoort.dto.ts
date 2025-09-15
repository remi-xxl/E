import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateJobReportDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  report: string;

  @IsOptional()
  @IsNotEmpty()
  photoUrl?: string;
}
