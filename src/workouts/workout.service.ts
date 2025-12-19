import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workout } from './workout.entity';
import { CreateWorkoutDto } from './dto/create-workout.dto';

@Injectable()
export class WorkoutService {
  constructor(
    @InjectRepository(Workout)
    private workoutRepo: Repository<Workout>,
  ) {}

  create(dto: CreateWorkoutDto) {
    const workout = this.workoutRepo.create(dto);
    return this.workoutRepo.save(workout);
  }

  findAll() {
    return this.workoutRepo.find({ relations: ['days', 'days.exercises'] });
  }

  async delete(id: number) {
    const workout = await this.workoutRepo.findOne({
      where: { id },
      relations: ['days', 'days.exercises'],
    });
    if (!workout) throw new NotFoundException('Workout not found');

    return this.workoutRepo.remove(workout);
  }
}
