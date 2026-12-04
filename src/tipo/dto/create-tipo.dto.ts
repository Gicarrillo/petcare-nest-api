import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTipoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  especie: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  descripcion_breve?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  raza: string;
}