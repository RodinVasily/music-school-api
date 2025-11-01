import {
  IsString,
  IsBoolean,
  IsOptional,
  MinLength,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from '../../user/dto/create-user.dto';

export class CreateStudentDto {
  @ValidateNested()
  @Type(() => CreateUserDto)
  user: CreateUserDto;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  instrument: string;

  @IsBoolean()
  @IsOptional()
  isActiveSubscription?: boolean;
}
