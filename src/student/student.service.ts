import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';
import { StudentToTeacherService } from '../student-to-teacher/student-to-teacher.service';
import { UserService } from '../user/user.service';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @Inject(StudentToTeacherService)
    private studentToTeacherService: StudentToTeacherService,
    private userService: UserService,
  ) {}

  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    // Create user first with hashed password
    const user = await this.userService.create(createStudentDto.user);

    // Create student entity with the created user
    const student = this.studentRepository.create({
      user,
      instrument: createStudentDto.instrument,
      isActiveSubscription: createStudentDto.isActiveSubscription ?? false,
    });

    return this.studentRepository.save(student);
  }

  async findAll(): Promise<Student[]> {
    return this.studentRepository.find({
      relations: ['user'],
    });
  }

  async findOne(id: string): Promise<Student> {
    const student = await this.studentRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    return student;
  }

  async findTeachers(id: string) {
    // Verify student exists
    await this.findOne(id);

    // Get students for this teacher
    return this.studentToTeacherService.findTeachersByStudentId(id);
  }

  async update(
    id: string,
    updateStudentDto: UpdateStudentDto,
  ): Promise<Student> {
    const student = await this.findOne(id);

    const { user, ...studentFields } = updateStudentDto;

    // Update user fields if provided (using UserService for password hashing)
    if (user) {
      student.user = await this.userService.update(student.user.id, user);
    }

    // Update student fields (only defined values)
    Object.assign(student, studentFields);

    return this.studentRepository.save(student);
  }

  async remove(id: string): Promise<void> {
    const student = await this.findOne(id);
    await this.studentRepository.remove(student);
  }
}
