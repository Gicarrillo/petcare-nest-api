import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCitaDto } from './dto/create-cita.dto';
import { CitaResponseDto, mapCitaToDto } from './dto/cita-response.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  constructor(
    @InjectRepository(Cita)
    private readonly citaRepo: Repository<Cita>,
  ) {}

  async create(dto: CreateCitaDto): Promise<CitaResponseDto> {
    const item = this.citaRepo.create(dto);
    item.fecha_solicitud = dto.fecha_solicitud ?? new Date();
    return mapCitaToDto(await this.citaRepo.save(item));
  }

  async findAll(): Promise<CitaResponseDto[]> {
    const citas = await this.citaRepo
      .createQueryBuilder('cita')
      .innerJoinAndSelect('cita.tipoCita', 'tipoCita')
      .innerJoinAndSelect('cita.mascota', 'mascota')
      .innerJoinAndSelect('mascota.tipo', 'tipo')
      .orderBy('cita.id_cita', 'ASC')
      .getMany();
    return citas.map(mapCitaToDto);
  }

  async findOne(id: number): Promise<CitaResponseDto> {
    const item = await this.citaRepo
      .createQueryBuilder('cita')
      .innerJoinAndSelect('cita.tipoCita', 'tipoCita')
      .innerJoinAndSelect('cita.mascota', 'mascota')
      .innerJoinAndSelect('mascota.tipo', 'tipo')
      .where('cita.id_cita = :id', { id })
      .getOne();
    if (!item) throw new NotFoundException(`Cita #${id} no encontrada`);
    return mapCitaToDto(item);
  }

  async update(id: number, dto: UpdateCitaDto): Promise<CitaResponseDto> {
    const item = await this.findOneEntity(id);
    Object.assign(item, dto);
    return mapCitaToDto(await this.citaRepo.save(item));
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const item = await this.findOneEntity(id);
    await this.citaRepo.remove(item);
    return { deleted: true, id };
  }

  private async findOneEntity(id: number): Promise<Cita> {
    const item = await this.citaRepo.findOne({ where: { id_cita: id } });
    if (!item) throw new NotFoundException(`Cita #${id} no encontrada`);
    return item;
  }
}