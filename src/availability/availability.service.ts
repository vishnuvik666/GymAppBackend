import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Availability } from './availability.entity';
import { CreateAvailabilityDto } from './dto/create-availability.dto';

@Injectable()
export class AvailabilityService {
  constructor(
    @InjectRepository(Availability)
    private repo: Repository<Availability>,
  ) {}

  create(dto: CreateAvailabilityDto) {
    const availability = this.repo.create(dto);
    return this.repo.save(availability);
  }

  findAll() {
    return this.repo.find();
  }

  async remove(id: number) {
    const availability = await this.repo.findOne({ where: { id } });
    if (!availability) {
      return null;
    }
    await this.repo.remove(availability);
    return availability;
  }
}
