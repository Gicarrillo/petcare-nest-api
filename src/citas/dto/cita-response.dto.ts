import {
  TipoCitaResponseDto,
  mapTipoCitaToDto,
} from '../../tipo_cita/dto/tipo-cita-response.dto';
import {
  MascotaResponseDto,
  mapMascotaToDto,
} from '../../mascotas/dto/mascota-response.dto';
import { Cita } from '../entities/cita.entity';

export interface CitaResponseDto {
  id_cita: number;
  id_mascota: number;
  id_veterinario: number | null;
  id_sucursal: number;
  id_tipocita: number;
  etapa: Cita['etapa'];
  fecha_solicitud: Date | null;
  fecha_cita: Date | null;
  mascota?: MascotaResponseDto;
  tipoCita?: TipoCitaResponseDto;
}

export function mapCitaToDto(cita: Cita): CitaResponseDto {
  return {
    id_cita: cita.id_cita,
    id_mascota: cita.id_mascota,
    id_veterinario: cita.id_veterinario,
    id_sucursal: cita.id_sucursal,
    id_tipocita: cita.id_tipocita,
    etapa: cita.etapa,
    fecha_solicitud: cita.fecha_solicitud,
    fecha_cita: cita.fecha_cita,
    mascota: cita.mascota ? mapMascotaToDto(cita.mascota) : undefined,
    tipoCita: cita.tipoCita ? mapTipoCitaToDto(cita.tipoCita) : undefined,
  };
}
