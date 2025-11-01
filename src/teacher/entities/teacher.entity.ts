import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { StudentToTeacher } from '../../student-to-teacher/entities/student-to-teacher.entity';

@Entity('teacher')
export class Teacher {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, { cascade: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'varchar', length: 100 })
  instrument: string;

  @Column({ type: 'int' })
  yearsOfExperience: number;

  @Column({ type: 'text', nullable: true })
  intro: string;

  @OneToMany(
    () => StudentToTeacher,
    (studentToTeacher) => studentToTeacher.teacher,
  )
  studentToTeachers: StudentToTeacher[];
}
