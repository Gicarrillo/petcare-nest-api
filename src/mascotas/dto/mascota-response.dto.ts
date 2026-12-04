import { TipoResponseDto, mapTipoToDto } from '../../tipo/dto/tipo-response.dto';
import { Mascota } from '../entities/mascotas.entity';

export interface MascotaResponseDto {
  id_mascota: number;
  id_usuario: number;
  id_tipo: number;
  nombre: string;
  sexo: string | null;
  peso_kilos: number | null;
  fecha_nacimiento: Date;
  tipo?: TipoResponseDto;
}

export function mapMascotaToDto(mascota: Mascota): MascotaResponseDto {
  return {
    id_mascota: mascota.id_mascota,
    id_usuario: mascota.id_usuario,
    id_tipo: mascota.id_tipo,
    nombre: mascota.nombre,
    sexo: mascota.sexo,
    peso_kilos: mascota.peso_kilos,
    fecha_nacimiento: mascota.fecha_nacimiento,
    tipo: mascota.tipo ? mapTipoToDto(mascota.tipo) : undefined,
  };
}
