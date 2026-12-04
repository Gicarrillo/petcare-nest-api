import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { HistorialClinicoService } from './historial-clinico.service';
import { HistorialClinico } from './entities/historial-clinico.entity';

describe('HistorialClinicoService joined query', () => {
  const queryBuilder = {
    innerJoinAndSelect: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    getMany: jest.fn(),
  };
  const repository = {
    createQueryBuilder: jest.fn().mockReturnValue(queryBuilder),
  };
  let service: HistorialClinicoService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HistorialClinicoService,
        {
          provide: getRepositoryToken(HistorialClinico),
          useValue: repository,
        },
      ],
    }).compile();
    service = module.get(HistorialClinicoService);
  });

  it('joins clinical history, appointment, pet, and their catalogs', async () => {
    queryBuilder.getMany.mockResolvedValueOnce([
      {
        id_historial: 15,
        id_cita: 10,
        diagnostico: 'Revision',
        tratamiento: 'Reposo',
        indicaciones: 'Regresar en una semana',
        fecha: new Date('2025-01-01'),
        notasExtras: null,
        cita: {
          id_cita: 10,
          id_mascota: 4,
          id_veterinario: null,
          id_sucursal: 1,
          id_tipocita: 3,
          etapa: 'atencion',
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
        },
      },
    ]);

    const result = await service.findAll(10);

    expect(result[0]).toMatchObject({
      id_historial: 15,
      cita: {
        tipoCita: { nombre_cita: 'Consulta' },
        mascota: { nombre: 'Luna', tipo: { especie: 'Perro' } },
      },
    });
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'historial.cita',
      'cita',
    );
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'cita.mascota',
      'mascota',
    );
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'mascota.tipo',
      'tipo',
    );
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'cita.tipoCita',
      'tipoCita',
    );
    expect(queryBuilder.where).toHaveBeenCalledWith(
      'historial.id_cita = :id_cita',
      { id_cita: 10 },
    );
  });

  it('propagates database errors from findAll', async () => {
    const error = new Error('query failed');
    queryBuilder.getMany.mockRejectedValueOnce(error);
    await expect(service.findAll()).rejects.toBe(error);
  });
});
