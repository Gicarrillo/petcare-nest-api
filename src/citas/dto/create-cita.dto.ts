import { Type } from 'class-transformer';
import { IsDate, IsIn, IsInt, IsOptional, Min } from 'class-validator';
import type { EtapaCita } from '../entities/cita.entity';

const ETAPAS_VALIDAS: EtapaCita[] = [
  'solicitud',
  'confirmacion',
  'atencion',
  'diagnostico_tratamiento',
  'indicaciones',
  'seguimiento',
];

export class CreateCitaDto {
  @IsInt()
  @Min(1)
  id_mascota: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  id_veterinario?: number | null;

  @IsInt()
  @Min(1)
  id_sucursal: number;

  @IsInt()
  @Min(1)
  id_tipocita: number;

  @IsOptional()
  @IsIn(ETAPAS_VALIDAS)
  etapa?: EtapaCita;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  fecha_solicitud?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  fecha_cita?: Date | null;
}