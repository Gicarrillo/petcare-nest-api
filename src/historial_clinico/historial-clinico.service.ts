import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  HistorialClinicoResponseDto,
  mapHistorialClinicoToDto,
} from './dto/historial-clinico-response.dto';
import { CreateHistorialDto } from './dto/create-historial.dto';
import { UpdateHistorialDto } from './dto/update-historial.dto';
import { HistorialClinico } from './entities/historial-clinico.entity';

@Injectable()
export class HistorialClinicoService {
  constructor(
    @InjectRepository(HistorialClinico)
    private readonly repo: Repository<HistorialClinico>,
  ) {}

  private validarFecha(fecha?: Date) {
    if (fecha && fecha > new Date()) {
      throw new BadRequestException(
        'La fecha no puede ser mayor a la fecha actual',
      );
    }
  }

  async create(
    dto: CreateHistorialDto,
  ): Promise<HistorialClinicoResponseDto> {
    this.validarFecha(dto.fecha);
    const nuevoHistorial = this.repo.create(dto);
    return mapHistorialClinicoToDto(await this.repo.save(nuevoHistorial));
  }

  async findAll(
    id_cita?: number,
  ): Promise<HistorialClinicoResponseDto[]> {
    const query = this.repo
      .createQueryBuilder('historial')
      .innerJoinAndSelect('historial.cita', 'cita')
      .innerJoinAndSelect('cita.mascota', 'mascota')
      .innerJoinAndSelect('mascota.tipo', 'tipo')
      .innerJoinAndSelect('cita.tipoCita', 'tipoCita');

    if (id_cita !== undefined) {
      query.where('historial.id_cita = :id_cita', { id_cita });
    }

    const historiales = await query
      .orderBy('historial.id_historial', 'DESC')
      .getMany();
    return historiales.map(mapHistorialClinicoToDto);
  }

  async findOne(id: number): Promise<HistorialClinicoResponseDto> {
    const historial = await this.repo.findOne({
      where: { id_historial: id },
      relations: { cita: true },
    });
    if (!historial) {
      throw new NotFoundException(
        `No existe el historial clínico con el id ${id}`,
      );
    }
    return mapHistorialClinicoToDto(historial);
  }

  async update(
    id: number,
    dto: UpdateHistorialDto,
  ): Promise<HistorialClinicoResponseDto> {
    const historial = await this.findOneEntity(id);
    const fecha = dto.fecha ?? historial.fecha;
    this.validarFecha(fecha);
    Object.assign(historial, dto);
    return mapHistorialClinicoToDto(await this.repo.save(historial));
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const historial = await this.findOneEntity(id);
    await this.repo.remove(historial);
    return { deleted: true, id };
  }

  private async findOneEntity(id: number): Promise<HistorialClinico> {
    const historial = await this.repo.findOne({
      where: { id_historial: id },
      relations: { cita: true },
    });
    if (!historial) {
      throw new NotFoundException(
        `No existe el historial clínico con el id ${id}`,
      );
    }
    return historial;
  }
}