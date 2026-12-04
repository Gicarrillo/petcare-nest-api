import { Type } from "class-transformer";
import {IsInt, IsIn, IsNumber, IsOptional, IsNotEmpty, IsString, Length, Min, IsDate} from "class-validator";
export class CreateMascotaDto{
    @IsInt()
    @Min(1)
    id_usuario:number;

    @IsInt()
    @Min(1)
    id_tipo:number;

    @IsString()
    @IsNotEmpty()
    @Length(1,60)
    nombre:string;

    @IsOptional()
    @IsIn(['MACHO','HEMBRA'])
    sexo:string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    peso_kilos:number;

    @Type(()=>Date)
    @IsDate()
    fecha_nacimiento:Date;
}