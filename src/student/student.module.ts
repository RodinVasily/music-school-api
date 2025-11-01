import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { Student } from './entities/student.entity';
import { LessonModule } from '../lesson/lesson.module';
import { UserModule } from '../user/user.module';
import { StudentToTeacherModule } from '../student-to-teacher/student-to-teacher.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Student]),
    StudentToTeacherModule,
    LessonModule,
    UserModule,
  ],
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule {}
