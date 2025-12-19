import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { WorkoutDay } from './workout-day.entity';

@Entity()
export class Exercise {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('int')
  sets: number;

  @Column('int')
  reps: number;

  @ManyToOne(() => WorkoutDay, (day) => day.exercises, {
    onDelete: 'CASCADE',
  })
  day: WorkoutDay;
}
