import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { Lesson, LessonStatus } from './entities/lesson.entity';
import { Student } from '../student/entities/student.entity';
import { Teacher } from '../teacher/entities/teacher.entity';

@Injectable()
export class LessonService {
  constructor(
    @InjectRepository(Lesson)
    private lessonRepository: Repository<Lesson>,
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
  ) {}

  async create(
    createLessonDto: CreateLessonDto,
    status: LessonStatus = LessonStatus.PENDING,
  ): Promise<Lesson> {
    const { studentId, teacherId, startTime, endTime } = createLessonDto;

    // Validate start and end times
    const start = new Date(startTime);
    const end = new Date(endTime);
    const now = new Date();

    if (start >= end) {
      throw new BadRequestException('End time must be after start time');
    }

    if (start < now || end < now) {
      throw new BadRequestException(
        'End time and start time should be in the future',
      );
    }

    // Check if student exists
    const student = await this.studentRepository.findOne({
      where: { id: studentId },
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }

    // Check if teacher exists
    const teacher = await this.teacherRepository.findOne({
      where: { id: teacherId },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${teacherId} not found`);
    }

    // Create the lesson
    const lesson = this.lessonRepository.create({
      student,
      teacher,
      startTime: start,
      endTime: end,
      status,
    });

    return this.lessonRepository.save(lesson);
  }

  async approve(id: string): Promise<Lesson> {
    const lesson = await this.lessonRepository.findOne({
      where: { id },
    });

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    if (lesson.status === LessonStatus.CANCELLED) {
      throw new BadRequestException('Cannot approve a cancelled lesson');
    }

    lesson.status = LessonStatus.APPROVED;

    return this.lessonRepository.save(lesson);
  }

  async cancel(id: string): Promise<Lesson> {
    const lesson = await this.lessonRepository.findOne({
      where: { id },
    });

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    lesson.status = LessonStatus.CANCELLED;

    return this.lessonRepository.save(lesson);
  }

  async findLessonsByTeacher(teacherId: string): Promise<Lesson[]> {
    // Verify teacher exists
    const teacher = await this.teacherRepository.findOne({
      where: { id: teacherId },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${teacherId} not found`);
    }

    return this.lessonRepository.find({
      where: { teacher: { id: teacherId } },
      relations: ['student', 'student.user', 'teacher', 'teacher.user'],
      order: { startTime: 'ASC' },
    });
  }

  async findLessonsByStudent(studentId: string): Promise<Lesson[]> {
    // Verify student exists
    const student = await this.studentRepository.findOne({
      where: { id: studentId },
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }

    return this.lessonRepository.find({
      where: { student: { id: studentId } },
      relations: ['student', 'student.user', 'teacher', 'teacher.user'],
      order: { startTime: 'ASC' },
    });
  }

  async findAll(): Promise<Lesson[]> {
    return this.lessonRepository.find({
      relations: ['student', 'student.user', 'teacher', 'teacher.user'],
      order: { startTime: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Lesson> {
    const lesson = await this.lessonRepository.findOne({
      where: { id },
      relations: ['student', 'student.user', 'teacher', 'teacher.user'],
    });

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    return lesson;
  }

  async remove(id: string): Promise<void> {
    const lesson = await this.findOne(id);
    await this.lessonRepository.remove(lesson);
  }
}
