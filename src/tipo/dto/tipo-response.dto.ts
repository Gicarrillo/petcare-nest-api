import { Tipo } from '../entities/tipo.entity';

export interface TipoResponseDto {
  id_tipo: number;
  especie: string;
  descripcion_breve: string | null;
  raza: string;
}

export function mapTipoToDto(tipo: Tipo): TipoResponseDto {
  return {
    id_tipo: tipo.id_tipo,
    especie: tipo.especie,
    descripcion_breve: tipo.descripcion_breve,
    raza: tipo.raza,
  };
}
