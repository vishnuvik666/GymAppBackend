import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Workout } from './workout.entity';
import { Exercise } from './exercise.entity';

@Entity()
export class WorkoutDay {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  dayNumber: number;

  @Column()
  muscleGroup: string;

  @ManyToOne(() => Workout, (workout) => workout.days, {
    onDelete: 'CASCADE',
  })
  workout: Workout;

  @OneToMany(() => Exercise, (exercise) => exercise.day, { cascade: true })
  exercises: Exercise[];
}
