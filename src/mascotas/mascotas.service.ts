import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  mapMascotaToDto,
  MascotaResponseDto,
} from './dto/mascota-response.dto';
import { CreateMascotaDto } from './dto/create-mascota.dto';
import { UpdateMascotaDto } from './dto/update-mascota.dto';
import { Mascota } from './entities/mascotas.entity';

@Injectable()
export class MascotasService {
  constructor(
    @InjectRepository(Mascota)
    private readonly repo: Repository<Mascota>,
  ) {}

  private validarFechaNacimiento(fecha?: Date) {
    if (fecha && fecha > new Date()) {
      throw new BadRequestException(
        'La fecha de nacimiento no puede ser mayor a la fecha actual',
      );
    }
  }

  async create(dto: CreateMascotaDto): Promise<MascotaResponseDto> {
    this.validarFechaNacimiento(dto.fecha_nacimiento);
    const nuevaMascota = this.repo.create(dto);
    return mapMascotaToDto(await this.repo.save(nuevaMascota));
  }

  async findAll(sexo?: string): Promise<MascotaResponseDto[]> {
    const query = this.repo
      .createQueryBuilder('mascota')
      .innerJoinAndSelect('mascota.tipo', 'tipo');

    if (sexo) {
      query.andWhere('mascota.sexo = :sexo', { sexo });
    }

    const mascotas = await query
      .orderBy('mascota.id_mascota', 'ASC')
      .getMany();
    return mascotas.map(mapMascotaToDto);
  }

  async findOne(id: number): Promise<MascotaResponseDto> {
    const mascota = await this.repo
      .createQueryBuilder('mascota')
      .innerJoinAndSelect('mascota.tipo', 'tipo')
      .where('mascota.id_mascota = :id', { id })
      .getOne();

    if (!mascota) {
      throw new NotFoundException(`No existe la mascota con el id ${id}`);
    }
    return mapMascotaToDto(mascota);
  }

  async update(
    id: number,
    dto: UpdateMascotaDto,
  ): Promise<MascotaResponseDto> {
    const mascota = await this.repo.findOne({
      where: { id_mascota: id },
      relations: { tipo: true },
    });
    if (!mascota) {
      throw new NotFoundException(`No existe la mascota con el id ${id}`);
    }

    const fechaNacimiento =
      dto.fecha_nacimiento ?? mascota.fecha_nacimiento;
    this.validarFechaNacimiento(fechaNacimiento);
    Object.assign(mascota, dto);
    return mapMascotaToDto(await this.repo.save(mascota));
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const mascota = await this.findOneEntity(id);
    await this.repo.remove(mascota);
    return { deleted: true, id };
  }

  private async findOneEntity(id: number): Promise<Mascota> {
    const mascota = await this.repo.findOne({ where: { id_mascota: id } });
    if (!mascota) {
      throw new NotFoundException(`No existe la mascota con el id ${id}`);
    }
    return mascota;
  }
}