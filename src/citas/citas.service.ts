import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  constructor(
    @InjectRepository(Cita)
    private readonly citaRepo: Repository<Cita>,
  ) {}

  async create(dto: CreateCitaDto): Promise<Cita> {
    const item = this.citaRepo.create({
      ...dto,
      fecha_solicitud: dto.fecha_solicitud ?? new Date(),
    });
    return await this.citaRepo.save(item);
  }

  async findAll(): Promise<Cita[]> {
    return await this.citaRepo.find({ order: { id_cita: 'ASC' } });
  }

  async findOne(id: number): Promise<Cita> {
    const item = await this.citaRepo.findOne({ where: { id_cita: id } });
    if (!item) throw new NotFoundException(`Cita #${id} no encontrada`);
    return item;
  }

  async update(id: number, dto: UpdateCitaDto): Promise<Cita> {
    const item = await this.findOne(id);
    Object.assign(item, dto);
    return await this.citaRepo.save(item);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const item = await this.findOne(id);
    await this.citaRepo.remove(item);
    return { deleted: true, id };
  }
}