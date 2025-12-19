import { IsString, IsBoolean, IsOptional, IsDateString } from 'class-validator';

export class CreateAvailabilityDto {
  @IsString()
  sessionName: string;

  @IsDateString()
  firstDate: string;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;

  @IsBoolean()
  repeatSessions: boolean;

  @IsOptional()
  @IsDateString()
  rangeStart?: string;

  @IsOptional()
  @IsDateString()
  rangeEnd?: string;
}
