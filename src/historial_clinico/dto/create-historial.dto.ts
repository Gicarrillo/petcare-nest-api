import { Type } from "class-transformer";
import { IsInt, IsNotEmpty, IsOptional, IsString, Min, IsDate } from "class-validator";

export class CreateHistorialDto{
    @IsInt()
    @Min(1)
    id_cita:number;

    @IsString()
    @IsNotEmpty()
    diagnostico:string;

    @IsString()
    @IsNotEmpty()
    tratamiento:string;

    @IsString()
    @IsNotEmpty()
    indicaciones:string;

    @IsOptional()
    @Type(()=>Date)
    @IsDate()
    fecha:Date;

    @IsOptional()
    @IsString()
    notasExtras:string;
}
// CREATE TABLE HISTORIAL_CLINICO (
//     id_historial NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
//     id_cita NUMBER NOT NULL,
//     diagnostico CLOB,
//     tratamiento CLOB,
//     indicaciones CLOB,
//     fecha TIMESTAMP DEFAULT SYSTIMESTAMP,
//     notas_extras CLOB DEFAULT NULL,
//     CONSTRAINT fk_historial_cita FOREIGN KEY (id_cita) REFERENCES
//     CITAS(id_cita)
// );