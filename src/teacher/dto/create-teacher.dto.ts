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
import { CreateUserDto } from '../../user/dto/create-user.dto';

export class CreateTeacherDto {
  @ValidateNested()
  @Type(() => CreateUserDto)
  user: CreateUserDto;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  instrument: string;

  @IsInt()
  @Min(0)
  yearsOfExperience: number;

  @IsString()
  @IsOptional()
  intro?: string;
}
