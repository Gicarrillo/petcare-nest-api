import { TipoCita } from '../entities/tipo_cita.entity';

export interface TipoCitaResponseDto {
  id_tipocita: number;
  nombre_cita: string;
  duracion_estimada: number | null;
  requisitos_previos: string | null;
}

export function mapTipoCitaToDto(tipoCita: TipoCita): TipoCitaResponseDto {
  return {
    id_tipocita: tipoCita.id_tipocita,
    nombre_cita: tipoCita.nombre_cita,
    duracion_estimada: tipoCita.duracion_estimada,
    requisitos_previos: tipoCita.requisitos_previos,
  };
}
