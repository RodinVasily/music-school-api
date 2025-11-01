import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentToTeacherDto } from './dto/create-student-to-teacher.dto';
import { StudentToTeacher } from './entities/student-to-teacher.entity';
import { Student } from '../student/entities/student.entity';
import { Teacher } from '../teacher/entities/teacher.entity';

@Injectable()
export class StudentToTeacherService {
  constructor(
    @InjectRepository(StudentToTeacher)
    private studentToTeacherRepository: Repository<StudentToTeacher>,
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
  ) {}

  async create(
    createStudentToTeacherDto: CreateStudentToTeacherDto,
  ): Promise<StudentToTeacher> {
    const { studentId, teacherId } = createStudentToTeacherDto;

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

    // Check if relationship already exists
    const existingRelation = await this.studentToTeacherRepository.findOne({
      where: { student: { id: studentId }, teacher: { id: teacherId } },
    });
    if (existingRelation) {
      throw new ConflictException(
        `Student ${studentId} is already enrolled with Teacher ${teacherId}`,
      );
    }

    // Create the relationship
    const studentToTeacher = this.studentToTeacherRepository.create({
      student,
      teacher,
    });

    return this.studentToTeacherRepository.save(studentToTeacher);
  }

  async remove(id: string): Promise<void> {
    const studentToTeacher = await this.studentToTeacherRepository.findOne({
      where: { id },
    });

    if (!studentToTeacher) {
      throw new NotFoundException(
        `Student-Teacher relationship with ID ${id} not found`,
      );
    }

    await this.studentToTeacherRepository.remove(studentToTeacher);
  }

  async removeByTeacherAndStudent(
    teacherId: string,
    studentId: string,
  ): Promise<void> {
    const studentToTeacher = await this.studentToTeacherRepository.findOne({
      where: { teacher: { id: teacherId }, student: { id: studentId } },
    });

    if (!studentToTeacher) {
      throw new NotFoundException(
        `Student-Teacher relationship between Teacher ${teacherId} and Student ${studentId} not found`,
      );
    }

    await this.studentToTeacherRepository.remove(studentToTeacher);
  }

  async findStudentsByTeacherId(teacherId: string): Promise<Student[]> {
    const relations = await this.studentToTeacherRepository.find({
      where: { teacher: { id: teacherId } },
      relations: ['student', 'student.user'],
    });

    return relations.map((relation) => relation.student);
  }

  async findTeachersByStudentId(studentId: string): Promise<Teacher[]> {
    const relations = await this.studentToTeacherRepository.find({
      where: { student: { id: studentId } },
      relations: ['teacher', 'teacher.user'],
    });

    return relations.map((relation) => relation.teacher);
  }
}
