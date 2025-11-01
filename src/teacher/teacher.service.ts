import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { Teacher } from './entities/teacher.entity';
import { StudentToTeacherService } from '../student-to-teacher/student-to-teacher.service';
import { Student } from '../student/entities/student.entity';
import { UserService } from '../user/user.service';

@Injectable()
export class TeacherService {
  constructor(
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @Inject(StudentToTeacherService)
    private studentToTeacherService: StudentToTeacherService,
    private userService: UserService,
  ) {}

  async create(createTeacherDto: CreateTeacherDto): Promise<Teacher> {
    // Create user first with hashed password
    const user = await this.userService.create(createTeacherDto.user);

    // Create teacher entity with the created user
    const teacher = this.teacherRepository.create({
      user,
      instrument: createTeacherDto.instrument,
      yearsOfExperience: createTeacherDto.yearsOfExperience,
      intro: createTeacherDto.intro,
    });

    return this.teacherRepository.save(teacher);
  }

  async findAll(): Promise<Teacher[]> {
    return this.teacherRepository.find({
      relations: ['user'],
    });
  }

  async findOne(id: string): Promise<Teacher> {
    const teacher = await this.teacherRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${id} not found`);
    }

    return teacher;
  }

  async update(
    id: string,
    updateTeacherDto: UpdateTeacherDto,
  ): Promise<Teacher> {
    const teacher = await this.findOne(id);

    const { user, ...teacherFields } = updateTeacherDto;

    // Update user fields if provided (using UserService for password hashing)
    if (user) {
      teacher.user = await this.userService.update(teacher.user.id, user);
    }

    // Update teacher fields (only defined values)
    Object.assign(teacher, teacherFields);

    return this.teacherRepository.save(teacher);
  }

  async remove(id: string): Promise<void> {
    const teacher = await this.findOne(id);
    await this.teacherRepository.remove(teacher);
  }

  async findStudents(id: string): Promise<Student[]> {
    // Verify teacher exists
    await this.findOne(id);

    // Get students for this teacher
    return this.studentToTeacherService.findStudentsByTeacherId(id);
  }
}
