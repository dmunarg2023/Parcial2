import { Controller, Post, Get, Patch, Delete, Param, Body, Req, Res, HttpStatus } from '@nestjs/common';
import type { Request, Response } from 'express';
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Controller('appointments')
export class AppointmentController {
  constructor(private readonly service: AppointmentService) {}

  @Post()
  async crear(@Body() dto: CreateAppointmentDto, @Req() req: Request, @Res() res: Response) {
    const usuario = req['user'] ?? { id: dto.pacienteId, rol: 'patient' };
    try {
      const cita = await this.service.crearCita(dto, usuario);
      res.status(HttpStatus.CREATED).json({ mensaje: 'Cita creada', cita });
    } catch (err) {
      res.status(err.status || 500).json({ mensaje: err.message || 'Error inesperado' });
    }
  }

  @Get()
  async obtener(@Req() req: Request, @Res() res: Response) {
    const usuario = req['user'] ?? { id: 'test', rol: 'patient' };
    try {
      const citas = await this.service.listarCitas(usuario);
      res.status(HttpStatus.OK).json({ mensaje: 'Citas obtenidas', citas });
    } catch (err) {
      res.status(err.status || 500).json({ mensaje: err.message || 'Error inesperado' });
    }
  }

  @Get(':id')
  async ver(@Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const usuario = req['user'] ?? { id: 'test', rol: 'patient' };
    try {
      const cita = await this.service.verCita(id, usuario);
      res.status(HttpStatus.OK).json({ mensaje: 'Cita consultada', cita });
    } catch (err) {
      res.status(err.status || 500).json({ mensaje: err.message || 'Error inesperado' });
    }
  }

  @Patch(':id')
  async actualizar(@Param('id') id: string, @Body() dto: UpdateAppointmentDto, @Req() req: Request, @Res() res: Response) {
    const usuario = req['user'] ?? { id: 'test', rol: 'doctor' };
    try {
      const cita = await this.service.actualizarEstado(id, dto, usuario);
      res.status(HttpStatus.OK).json({ mensaje: 'Estado actualizado', cita });
    } catch (err) {
      res.status(err.status || 500).json({ mensaje: err.message || 'Error inesperado' });
    }
  }

  @Delete(':id')
  async eliminar(@Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const usuario = req['user'] ?? { id: 'test', rol: 'patient' };
    try {
      await this.service.borrarCita(id, usuario);
      res.status(HttpStatus.OK).json({ mensaje: 'Cita eliminada' });
    } catch (err) {
      res.status(err.status || 500).json({ mensaje: err.message || 'Error inesperado' });
    }
  }
}