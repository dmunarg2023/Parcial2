import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum EstadoCita {
	PENDIENTE = 'pending',
	CANCELADA = 'cancelled',
	COMPLETADA = 'done',
}

@Entity('appointments')
export class Appointment {
	@PrimaryGeneratedColumn('uuid')
	id: string;

	@Column('uuid')
	pacienteId: string;

	@Column('uuid')
	medicoId: string;

	@Column('timestamp')
	fechaHora: Date;

	@Column({ type: 'enum', enum: EstadoCita, default: EstadoCita.PENDIENTE })
	estado: EstadoCita;

	@CreateDateColumn({ name: 'creada_en' })
	creada_en: Date;
}