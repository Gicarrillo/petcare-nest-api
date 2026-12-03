import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'TIPO_CITA' })
export class TipoCita {
  @PrimaryGeneratedColumn({ name: 'ID_TIPOCITA', type: 'number' })
  id_tipocita: number;

  @Column({ name: 'NOMBRE_CITA', type: 'varchar2', length: 60 })
  nombre_cita: string;

  @Column({
    name: 'DURACION_ESTIMADA',
    type: 'number',
    nullable: true,
  })
  duracion_estimada: number | null;

  @Column({
    name: 'REQUISITOS_PREVIOS',
    type: 'clob',
    nullable: true,
  })
  requisitos_previos: string | null;
}