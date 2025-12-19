import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkoutService } from './workout.service';
import { WorkoutController } from './workout.controller';
import { Workout } from './workout.entity';
import { WorkoutDay } from './workout-day.entity';
import { Exercise } from './exercise.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Workout, WorkoutDay, Exercise])],
  providers: [WorkoutService],
  controllers: [WorkoutController],
})
export class WorkoutModule {}
