import { IsUUID, IsNotEmpty, IsDateString, IsEnum, IsOptional } from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID()
  @IsNotEmpty()
  pacienteId: string;

  @IsUUID()
  @IsNotEmpty()
  medicoId: string;

  @IsDateString()
  @IsNotEmpty()
  fechaHora: Date;
}