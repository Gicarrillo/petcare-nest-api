import { CitaResponseDto, mapCitaToDto } from '../../citas/dto/cita-response.dto';
import { HistorialClinico } from '../entities/historial-clinico.entity';

export interface HistorialClinicoResponseDto {
  id_historial: number;
  id_cita: number;
  diagnostico: string;
  tratamiento: string;
  indicaciones: string;
  fecha: Date;
  notasExtras: string | null;
  cita?: CitaResponseDto;
}

export function mapHistorialClinicoToDto(
  historial: HistorialClinico,
): HistorialClinicoResponseDto {
  return {
    id_historial: historial.id_historial,
    id_cita: historial.id_cita,
    diagnostico: historial.diagnostico,
    tratamiento: historial.tratamiento,
    indicaciones: historial.indicaciones,
    fecha: historial.fecha,
    notasExtras: historial.notasExtras ?? null,
    cita: historial.cita ? mapCitaToDto(historial.cita) : undefined,
  };
}
