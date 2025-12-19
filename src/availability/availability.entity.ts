import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Availability {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  sessionName: string;

  @Column({ type: 'date' })
  firstDate: string;

  @Column()
  startTime: string; // HH:mm

  @Column()
  endTime: string; // HH:mm

  @Column({ default: false })
  repeatSessions: boolean;

  @Column({ type: 'date', nullable: true })
  rangeStart: string;

  @Column({ type: 'date', nullable: true })
  rangeEnd: string;
}
