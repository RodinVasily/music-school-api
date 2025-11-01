import { IsUUID, IsDateString } from 'class-validator';

export class CreateLessonDto {
  @IsUUID()
  studentId: string;

  @IsUUID()
  teacherId: string;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;
}
