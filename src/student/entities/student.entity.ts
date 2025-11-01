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

@Entity('student')
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, { cascade: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'varchar', length: 100 })
  instrument: string;

  @Column({ type: 'boolean', default: false })
  isActiveSubscription: boolean;

  @OneToMany(
    () => StudentToTeacher,
    (studentToTeacher) => studentToTeacher.student,
  )
  studentToTeachers: StudentToTeacher[];
}
