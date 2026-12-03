import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Cita } from "../../citas/entities/cita.entity";
@Entity({name:'HISTORIAL_CLINICO'})
export class HistorialClinico{
    @PrimaryGeneratedColumn('identity',{name:'ID_HISTORIAL'})
    id_historial:number;
    @Column({name:'ID_CITA'})
    id_cita:number;
    @ManyToOne(()=>Cita)
    @JoinColumn({name:'ID_CITA'})
    cita:Cita;
    @Column({name:'DIAGNOSTICO', type:'clob'})
    diagnostico:string;
    @Column({name:'TRATAMIENTO', type:'clob'})
    tratamiento:string;
    @Column({name:'INDICACIONES', type:'clob'})
    indicaciones:string;
    @Column({name:'FECHA', type:'timestamp', default:()=> 'SYSTIMESTAMP'})
    fecha:Date;
    @Column({name:'NOTAS_EXTRAS', type:'clob', nullable:true})
    notasExtras:string;
}