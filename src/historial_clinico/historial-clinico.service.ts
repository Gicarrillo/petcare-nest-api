import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { HistorialClinico } from "./entities/historial-clinico.entity";
import { Repository } from "typeorm";
import { CreateHistorialDto } from "./dto/create-historial.dto";
import { UpdateHistorialDto } from "./dto/update-historial.dto";

@Injectable()
export class HistorialClinicoService{
    constructor(@InjectRepository(HistorialClinico) private readonly repo:Repository<HistorialClinico>){}

    private validarFecha(fecha?:Date){
        if (fecha && fecha>new Date()){
            throw new BadRequestException('La fecha no puede ser mayor a la fecha actual');
        }
    }
    async create(dto: CreateHistorialDto){
        this.validarFecha(dto.fecha);
        const nuevoHistorial=this.repo.create(dto);
        return await this.repo.save(nuevoHistorial);
    }
    async findAll(id_cita?:number):Promise<HistorialClinico[]>{
        return await this.repo.find({
            where: id_cita?{id_cita}:{},
            relations:{cita:true},
            order:{id_historial:'DESC'},
        });
    }
    async findOne(id:number):Promise<HistorialClinico>{
        const historial=await this.repo.findOne({
            where:{id_historial:id},
            relations:{cita:true},
        });
        if(!historial){
            throw new NotFoundException(`No existe el historial clínico con el id ${id}`);
        }
        return historial;
    }
    async update(id:number, dto:UpdateHistorialDto):Promise<HistorialClinico>{
        const historial=await this.findOne(id);
        const fecha=dto.fecha??historial.fecha;
        this.validarFecha(fecha);

        Object.assign(historial,dto);
        return await this.repo.save(historial);
    }
    async remove(id:number):Promise<{deleted:boolean; id:number}>{
        const historial=await this.findOne(id);
        await this.repo.remove(historial);
        return {deleted:true, id};
    }
}