import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { EstadoCita } from './entities/appointment.entity';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { CreateAppointmentDto } from './dto/appointment.dto';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private readonly repo: Repository<Appointment>,
  ) {}

  private rolUsuario(usuario: any): string {
    return usuario?.rol ?? 'patient';
  }

  async crearCita(dto: CreateAppointmentDto, usuario: any) {
    if (!dto.pacienteId || !dto.medicoId || !dto.fechaHora) throw new BadRequestException('Faltan datos');
    if (this.rolUsuario(usuario) !== 'patient') throw new ForbiddenException('Solo pacientes pueden crear citas');
    const nueva = this.repo.create({
      ...dto,
      estado: EstadoCita.PENDIENTE,
      creada_en: new Date(),
    });
    return await this.repo.save(nueva);
  }

  async listarCitas(usuario: any) {
    const rol = this.rolUsuario(usuario);
    if (rol === 'admin') return this.repo.find();
    if (rol === 'doctor') return this.repo.find({ where: { medicoId: usuario.id } });
    return this.repo.find({ where: { pacienteId: usuario.id } });
  }

  async verCita(id: string, usuario: any) {
    const cita = await this.repo.findOne({ where: { id } });
    if (!cita) throw new NotFoundException('No existe la cita');
    const rol = this.rolUsuario(usuario);
    if (rol === 'admin') return cita;
    if (rol === 'doctor' && cita.medicoId !== usuario.id) throw new ForbiddenException('No autorizado');
    if (rol === 'patient' && cita.pacienteId !== usuario.id) throw new ForbiddenException('No autorizado');
    return cita;
  }

  async actualizarEstado(id: string, dto: UpdateAppointmentDto, usuario: any) {
    const cita = await this.repo.findOne({ where: { id } });
    if (!cita) throw new NotFoundException('No existe la cita');
    if (this.rolUsuario(usuario) !== 'doctor') throw new ForbiddenException('Solo doctores pueden actualizar estado');
    if (cita.estado !== EstadoCita.PENDIENTE) throw new BadRequestException('Solo citas pendientes pueden cambiar estado');
    if (!dto.estado || ![EstadoCita.COMPLETADA, EstadoCita.CANCELADA].includes(dto.estado)) throw new BadRequestException('Estado inválido');
    cita.estado = dto.estado;
    return await this.repo.save(cita);
  }

  async borrarCita(id: string, usuario: any) {
    const cita = await this.repo.findOne({ where: { id } });
    if (!cita) throw new NotFoundException('No existe la cita');
    if (this.rolUsuario(usuario) !== 'patient' || cita.pacienteId !== usuario.id) throw new ForbiddenException('Solo el paciente puede cancelar su cita');
    await this.repo.remove(cita);
    return true;
  }
}