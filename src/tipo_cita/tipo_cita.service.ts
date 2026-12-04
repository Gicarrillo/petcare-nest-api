import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTipoCitaDto } from './dto/create-tipo_cita.dto';
import { UpdateTipoCitaDto } from './dto/update-tipo_cita.dto';
import { TipoCita } from './entities/tipo_cita.entity';

@Injectable()
export class TipoCitaService {
  constructor(
    @InjectRepository(TipoCita)
    private readonly tipoCitaRepo: Repository<TipoCita>,
  ) {}

  async create(dto: CreateTipoCitaDto): Promise<TipoCita> {
    const item = this.tipoCitaRepo.create(dto);
    return await this.tipoCitaRepo.save(item);
  }

  async findAll(): Promise<TipoCita[]> {
    return await this.tipoCitaRepo.find({ order: { id_tipocita: 'ASC' } });
  }

  async findOne(id: number): Promise<TipoCita> {
    const item = await this.tipoCitaRepo.findOne({
      where: { id_tipocita: id },
    });
    if (!item) throw new NotFoundException(`Tipo de cita #${id} no encontrado`);
    return item;
  }

  async update(id: number, dto: UpdateTipoCitaDto): Promise<TipoCita> {
    const item = await this.findOne(id);
    Object.assign(item, dto);
    return await this.tipoCitaRepo.save(item);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const item = await this.findOne(id);
    await this.tipoCitaRepo.remove(item);
    return { deleted: true, id };
  }
}