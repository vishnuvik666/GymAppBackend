import {
  IsString,
  IsNotEmpty,
  IsOptional,
  ValidateNested,
  IsInt,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

class CreateExerciseDto {
  @IsString() name: string;
  @IsInt() sets: number;
  @IsInt() reps: number;
}

class CreateDayDto {
  @IsInt() dayNumber: number;
  @IsString() muscleGroup: string;

  @ValidateNested({ each: true })
  @Type(() => CreateExerciseDto)
  exercises: CreateExerciseDto[];
}

export class CreateWorkoutDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @ValidateNested({ each: true })
  @Type(() => CreateDayDto)
  days: CreateDayDto[];
}
