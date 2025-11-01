import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Headers,
} from '@nestjs/common';
import { LessonService } from './lesson.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { TeacherOnlyGuard } from './guards/teacher-only.guard';
import { LessonStatus } from './entities/lesson.entity';

@Controller('lesson')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Post()
  create(
    @Body() createLessonDto: CreateLessonDto,
    @Headers('teacher') teacherHeader?: string,
  ) {
    // If Teacher header is "true", create an approved lesson
    const status =
      teacherHeader === 'true' ? LessonStatus.APPROVED : LessonStatus.PENDING;

    return this.lessonService.create(createLessonDto, status);
  }

  @Get()
  findAll() {
    return this.lessonService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lessonService.findOne(id);
  }

  @Post(':id/approve')
  @UseGuards(TeacherOnlyGuard)
  approve(@Param('id') id: string) {
    return this.lessonService.approve(id);
  }

  @Post(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.lessonService.cancel(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lessonService.remove(id);
  }
}
