import { Module } from "@nestjs/common";
import {HistorialClinicoController} from "./historial-clinico.controller";
import {HistorialClinicoService} from "./historial-clinico.service";
import {TypeOrmModule} from "@nestjs/typeorm";
import {HistorialClinico} from "./entities/historial-clinico.entity";

@Module({
    imports:[TypeOrmModule.forFeature([HistorialClinico])],
    controllers:[HistorialClinicoController],
    providers:[HistorialClinicoService],
})
export class HistorialClinicoModule{}