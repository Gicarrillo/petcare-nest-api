import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTipoCitaDto } from './dto/create-tipo_cita.dto';
import {
  mapTipoCitaToDto,
  TipoCitaResponseDto,
} from './dto/tipo-cita-response.dto';
import { UpdateTipoCitaDto } from './dto/update-tipo_cita.dto';
import { TipoCita } from './entities/tipo_cita.entity';

@Injectable()
export class TipoCitaService {
  constructor(
    @InjectRepository(TipoCita)
    private readonly tipoCitaRepo: Repository<TipoCita>,
  ) {}

  async create(dto: CreateTipoCitaDto): Promise<TipoCitaResponseDto> {
    const item = this.tipoCitaRepo.create(dto);
    return mapTipoCitaToDto(await this.tipoCitaRepo.save(item));
  }

  async findAll(): Promise<TipoCitaResponseDto[]> {
    const items = await this.tipoCitaRepo.find({
      order: { id_tipocita: 'ASC' },
    });
    return items.map(mapTipoCitaToDto);
  }

  async findOne(id: number): Promise<TipoCitaResponseDto> {
    const item = await this.tipoCitaRepo.findOne({
      where: { id_tipocita: id },
    });
    if (!item) throw new NotFoundException(`Tipo de cita #${id} no encontrado`);
    return mapTipoCitaToDto(item);
  }

  async update(
    id: number,
    dto: UpdateTipoCitaDto,
  ): Promise<TipoCitaResponseDto> {
    const item = await this.tipoCitaRepo.findOne({
      where: { id_tipocita: id },
    });
    if (!item) throw new NotFoundException(`Tipo de cita #${id} no encontrado`);
    Object.assign(item, dto);
    return mapTipoCitaToDto(await this.tipoCitaRepo.save(item));
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const item = await this.findOne(id);
    await this.tipoCitaRepo.remove(item);
    return { deleted: true, id };
  }
}