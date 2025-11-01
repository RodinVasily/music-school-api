import {
  IsString,
  IsBoolean,
  IsOptional,
  MinLength,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateUserDto } from '../../user/dto/update-user.dto';

export class UpdateStudentDto {
  @ValidateNested()
  @Type(() => UpdateUserDto)
  @IsOptional()
  user?: UpdateUserDto;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  @IsOptional()
  instrument?: string;

  @IsBoolean()
  @IsOptional()
  isActiveSubscription?: boolean;
}
