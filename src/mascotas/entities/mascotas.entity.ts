import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import {Tipo} from "../../tipo/entities/tipo.entity";
@Entity
({name: 'MASCOTAS'})
export class Mascota{
    @PrimaryGeneratedColumn('identity',{name:'ID_MASCOTA'})
    id_mascota:number;
    @Column({name:'ID_USUARIO', type:'number'})
    id_usuario:number;
    @Column({name:'ID_TIPO', type:'number'})
    id_tipo:number;
    @ManyToOne(()=>Tipo, {eager:false})
    @JoinColumn({name:'ID_TIPO'})
    tipo:Tipo;
    @Column({name:'NOMBRE', length:60, type:'varchar2'})
    nombre:string;
    @Column({name:'SEXO', length:10, type:'varchar2', nullable:true})
    sexo:string;
    @Column({name:'PESO_KILOS', type:'number', nullable:true, precision:5, scale:2})
    peso_kilos:number;
    @Column({name:'FECHA_NACIMIENTO', type:'date'})
    fecha_nacimiento:Date;
}