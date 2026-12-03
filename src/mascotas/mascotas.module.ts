import { Module } from "@nestjs/common";
import {MascotasController} from "./mascotas.controller";
import {MascotasService} from "./mascotas.service";
import {TypeOrmModule} from "@nestjs/typeorm";
import {Mascota} from "./entities/mascotas.entity";
@Module({
    imports:[TypeOrmModule.forFeature([Mascota])],
    controllers:[MascotasController],
    providers:[MascotasService],
})
export class MascotasModule{}