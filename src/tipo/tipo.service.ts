import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTipoDto } from './dto/create-tipo.dto';
import { UpdateTipoDto } from './dto/update-tipo.dto';
import { Tipo } from './entities/tipo.entity';

@Injectable()
export class TipoService {
  constructor(
    @InjectRepository(Tipo)
    private readonly tipoRepo: Repository<Tipo>,
  ) {}

  async create(dto: CreateTipoDto): Promise<Tipo> {
    const item = this.tipoRepo.create(dto);
    return await this.tipoRepo.save(item);
  }

  async findAll(): Promise<Tipo[]> {
    return await this.tipoRepo.find({ order: { id_tipo: 'ASC' } });
  }

  async findOne(id: number): Promise<Tipo> {
    const item = await this.tipoRepo.findOne({ where: { id_tipo: id } });
    if (!item) throw new NotFoundException(`Tipo #${id} no encontrado`);
    return item;
  }

  async update(id: number, dto: UpdateTipoDto): Promise<Tipo> {
    const item = await this.findOne(id);
    Object.assign(item, dto);
    return await this.tipoRepo.save(item);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const item = await this.findOne(id);
    await this.tipoRepo.remove(item);
    return { deleted: true, id };
  }
}