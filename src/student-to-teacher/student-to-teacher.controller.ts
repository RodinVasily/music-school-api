import {
  Controller,
  Post,
  Body,
  Param,
  Delete,
} from '@nestjs/common';
import { StudentToTeacherService } from './student-to-teacher.service';
import { CreateStudentToTeacherDto } from './dto/create-student-to-teacher.dto';

@Controller('student-to-teacher')
export class StudentToTeacherController {
  constructor(
    private readonly studentToTeacherService: StudentToTeacherService,
  ) {}

  @Post()
  create(@Body() createStudentToTeacherDto: CreateStudentToTeacherDto) {
    return this.studentToTeacherService.create(createStudentToTeacherDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentToTeacherService.remove(id);
  }

  @Delete(':teacherId/:studentId')
  removeByTeacherAndStudent(
    @Param('teacherId') teacherId: string,
    @Param('studentId') studentId: string,
  ) {
    return this.studentToTeacherService.removeByTeacherAndStudent(
      teacherId,
      studentId,
    );
  }
}
