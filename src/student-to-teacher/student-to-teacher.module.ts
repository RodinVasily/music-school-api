import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentToTeacherService } from './student-to-teacher.service';
import { StudentToTeacherController } from './student-to-teacher.controller';
import { StudentToTeacher } from './entities/student-to-teacher.entity';
import { Student } from '../student/entities/student.entity';
import { Teacher } from '../teacher/entities/teacher.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StudentToTeacher, Student, Teacher])],
  controllers: [StudentToTeacherController],
  providers: [StudentToTeacherService],
  exports: [StudentToTeacherService],
})
export class StudentToTeacherModule {}
