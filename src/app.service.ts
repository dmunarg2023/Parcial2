import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { AppointmentModule } from './appointment/appointment.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'locqalhost',
      port: Number('5432'),
      username: 'postgres',
      password: 'Cami2025:)',
      database: 'parcial2',
      autoLoadEntities: true,
      synchronize: true,
    }),

    UsersModule,
    RolesModule,
    AppointmentModule,
  ],
})
export class AppModule {}

