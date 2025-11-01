import {
  IsString,
  IsInt,
  IsOptional,
  MinLength,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateUserDto } from '../../user/dto/update-user.dto';

export class UpdateTeacherDto {
  @ValidateNested()
  @Type(() => UpdateUserDto)
  @IsOptional()
  user?: UpdateUserDto;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  @IsOptional()
  instrument?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  yearsOfExperience?: number;

  @IsString()
  @IsOptional()
  intro?: string;
}
