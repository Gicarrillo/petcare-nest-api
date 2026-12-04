import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateTipoCitaDto {
  @IsOptional()
  @IsString()
  @MaxLength(60)
  nombre_cita?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  duracion_estimada?: number;

  @IsOptional()
  @IsString()
  requisitos_previos?: string;
}