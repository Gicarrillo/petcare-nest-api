import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CitasService } from './citas.service';
import { Cita } from './entities/cita.entity';

describe('CitasService joined queries', () => {
  const queryBuilder = {
    innerJoinAndSelect: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    getMany: jest.fn(),
    getOne: jest.fn(),
  };
  const repository = {
    createQueryBuilder: jest.fn().mockReturnValue(queryBuilder),
  };
  let service: CitasService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CitasService,
        { provide: getRepositoryToken(Cita), useValue: repository },
      ],
    }).compile();
    service = module.get(CitasService);
  });

  const citaWithRelations = () => ({
    id_cita: 10,
    id_mascota: 4,
    id_veterinario: null,
    id_sucursal: 1,
    id_tipocita: 3,
    etapa: 'solicitud' as const,
    fecha_solicitud: null,
    fecha_cita: null,
    tipoCita: {
      id_tipocita: 3,
      nombre_cita: 'Consulta',
      duracion_estimada: 30,
      requisitos_previos: null,
    },
    mascota: {
      id_mascota: 4,
      id_usuario: 8,
      id_tipo: 2,
      nombre: 'Luna',
      sexo: 'HEMBRA',
      peso_kilos: 5,
      fecha_nacimiento: new Date('2022-01-01'),
      tipo: {
        id_tipo: 2,
        especie: 'Perro',
        descripcion_breve: null,
        raza: 'Mestiza',
      },
    },
  });

  function expectAllRelationsJoined() {
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'cita.tipoCita',
      'tipoCita',
    );
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'cita.mascota',
      'mascota',
    );
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'mascota.tipo',
      'tipo',
    );
  }

  it('findAll joins appointment, pet, and pet type and maps the response', async () => {
    queryBuilder.getMany.mockResolvedValueOnce([citaWithRelations()]);

    const result = await service.findAll();

    expect(result[0]).toMatchObject({
      id_cita: 10,
      tipoCita: { nombre_cita: 'Consulta' },
      mascota: { nombre: 'Luna', tipo: { especie: 'Perro' } },
    });
    expectAllRelationsJoined();
  });

  it('propagates database errors from findAll', async () => {
    const error = new Error('query failed');
    queryBuilder.getMany.mockRejectedValueOnce(error);
    await expect(service.findAll()).rejects.toBe(error);
  });

  it('findOne joins appointment, pet, and pet type and maps the response', async () => {
    queryBuilder.getOne.mockResolvedValueOnce(citaWithRelations());

    const result = await service.findOne(10);

    expect(result).toMatchObject({
      id_cita: 10,
      tipoCita: { nombre_cita: 'Consulta' },
      mascota: { nombre: 'Luna', tipo: { especie: 'Perro' } },
    });
    expectAllRelationsJoined();
    expect(queryBuilder.where).toHaveBeenCalledWith('cita.id_cita = :id', {
      id: 10,
    });
  });

  it('returns not found when findOne has no matching row', async () => {
    queryBuilder.getOne.mockResolvedValueOnce(null);
    await expect(service.findOne(404)).rejects.toThrow('Cita #404 no encontrada');
  });
});
