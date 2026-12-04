import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateTipoDto {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  especie?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  descripcion_breve?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  raza?: string;
}