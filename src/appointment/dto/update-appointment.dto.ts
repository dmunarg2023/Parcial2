import { IsEnum } from 'class-validator';
import { EstadoCita } from '../entities/appointment.entity';

export class UpdateAppointmentDto {
  @IsEnum(EstadoCita)
  estado: EstadoCita;
}