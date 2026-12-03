import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'TIPO' })
export class Tipo {
  @PrimaryGeneratedColumn({ name: 'ID_TIPO', type: 'number' })
  id_tipo: number;

  @Column({ name: 'ESPECIE', type: 'varchar2', length: 50 })
  especie: string;

  @Column({
    name: 'DESCRIPCION_BREVE',
    type: 'varchar2',
    length: 60,
    nullable: true,
  })
  descripcion_breve: string | null;

  @Column({ name: 'RAZA', type: 'varchar2', length: 50 })
  raza: string;
}