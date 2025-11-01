import { IsUUID } from 'class-validator';

export class CreateStudentToTeacherDto {
  @IsUUID()
  studentId: string;

  @IsUUID()
  teacherId: string;
}
