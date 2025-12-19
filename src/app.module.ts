import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { WorkoutModule } from './workouts/workout.module';
import { AvailabilityModule } from './availability/availability.module';

@Module({
  imports: [
    // 👇 THIS loads .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 👇 THIS safely reads env values
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    AuthModule,
    UsersModule,
    WorkoutModule,
    AvailabilityModule,
  ],
})
export class AppModule {}
