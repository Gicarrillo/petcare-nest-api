import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {Mascota} from "./entities/mascotas.entity";
import {Repository} from "typeorm";
import { CreateMascotaDto } from "./dto/create-mascota.dto";
import { UpdateMascotaDto } from "./dto/update-mascota.dto";
@Injectable()
export class MascotasService{
    constructor(@InjectRepository(Mascota) private readonly repo:Repository<Mascota>){}
    
    private validarFechaNacimiento(fecha?:Date){
        if (fecha && fecha>new Date()){
            throw new BadRequestException('La fecha de nacimiento no puede ser mayor a la fecha actual');
        }
    }
    async create(dto:CreateMascotaDto):Promise<Mascota>{
        this.validarFechaNacimiento(dto.fecha_nacimiento);
        const nuevaMascota=this.repo.create(dto);
        return await this.repo.save(nuevaMascota);
    }
    async findAll(sexo?:string):Promise<Mascota[]>{
        return await this.repo.find({
            where: sexo?{sexo}:{},
            relations:{tipo:true},
            order:{id_mascota:'ASC'},
        });
    }
    async findOne(id:number):Promise<Mascota>{
        const mascota=await this.repo.findOne({
            where:{id_mascota:id},
            relations:{tipo:true},
        });
        if(!mascota){
            throw new NotFoundException(`No existe la mascota con el id ${id}`);
        }
        return mascota;
    }
    async update(id:number, dto:UpdateMascotaDto):Promise<Mascota>{
        const mascota=await this.findOne(id);
        const fecha_nacimiento=dto.fecha_nacimiento??mascota.fecha_nacimiento;
        this.validarFechaNacimiento(fecha_nacimiento);
        Object.assign(mascota,dto);
        return await this.repo.save(mascota);
    }
    async remove(id:number):Promise<{deleted:boolean; id:number}>{
        const mascota=await this.findOne(id);
        await this.repo.remove(mascota);
        return {deleted:true, id};
    }
}