import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Mascota } from '../../mascotas/entities/mascotas.entity';
import { TipoCita } from '../../tipo_cita/entities/tipo_cita.entity';

export type EtapaCita =
  | 'solicitud'
  | 'confirmacion'
  | 'atencion'
  | 'diagnostico_tratamiento'
  | 'indicaciones'
  | 'seguimiento';

@Entity({ name: 'CITAS' })
export class Cita {
  @PrimaryGeneratedColumn({ name: 'ID_CITA', type: 'number' })
  id_cita: number;

  @Column({ name: 'ID_MASCOTA', type: 'number' })
  id_mascota: number;

  @ManyToOne(() => Mascota, { eager: false })
  @JoinColumn({ name: 'ID_MASCOTA' })
  mascota?: Mascota;

  @Column({ name: 'ID_VETERINARIO', type: 'number', nullable: true })
  id_veterinario: number | null;

  @Column({ name: 'ID_SUCURSAL', type: 'number' })
  id_sucursal: number;

  @Column({ name: 'ID_TIPOCITA', type: 'number' })
  id_tipocita: number;

  @ManyToOne(() => TipoCita, { eager: false })
  @JoinColumn({ name: 'ID_TIPOCITA' })
  tipoCita?: TipoCita;

  @Column({
    name: 'ETAPA',
    type: 'varchar2',
    length: 35,
    default: 'solicitud',
  })
  etapa: EtapaCita;

  @Column({
    name: 'FECHA_SOLICITUD',
    type: 'timestamp',
    nullable: true,
  })
  fecha_solicitud: Date | null;

  @Column({
    name: 'FECHA_CITA',
    type: 'timestamp',
    nullable: true,
  })
  fecha_cita: Date | null;
}