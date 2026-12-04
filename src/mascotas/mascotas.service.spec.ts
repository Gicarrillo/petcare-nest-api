import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MascotasService } from './mascotas.service';
import { Mascota } from './entities/mascotas.entity';

describe('MascotasService joined queries', () => {
  const queryBuilder = {
    innerJoinAndSelect: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    getMany: jest.fn(),
    getOne: jest.fn(),
  };
  const repository = {
    createQueryBuilder: jest.fn().mockReturnValue(queryBuilder),
  };
  let service: MascotasService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MascotasService,
        { provide: getRepositoryToken(Mascota), useValue: repository },
      ],
    }).compile();
    service = module.get(MascotasService);
  });

  it('findAll joins the catalog and maps the response', async () => {
    queryBuilder.getMany.mockResolvedValueOnce([
      {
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
          internal: 'not returned',
        },
        internal: 'not returned',
      },
    ]);

    await expect(service.findAll()).resolves.toEqual([
      {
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
    ]);
    expect(queryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'mascota.tipo',
      'tipo',
    );
  });

  it('propagates database errors from findAll', async () => {
    const error = new Error('query failed');
    queryBuilder.getMany.mockRejectedValueOnce(error);
    await expect(service.findAll()).rejects.toBe(error);
  });

  it('findOne joins the catalog and maps the response', async () => {
    queryBuilder.getOne.mockResolvedValueOnce({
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
    });

    await expect(service.findOne(4)).resolves.toMatchObject({
      id_mascota: 4,
      tipo: { especie: 'Perro', raza: 'Mestiza' },
    });
    expect(queryBuilder.where).toHaveBeenCalledWith(
      'mascota.id_mascota = :id',
      { id: 4 },
    );
  });

  it('returns not found when findOne has no matching row', async () => {
    queryBuilder.getOne.mockResolvedValueOnce(null);
    await expect(service.findOne(404)).rejects.toThrow(
      'No existe la mascota con el id 404',
    );
  });
});
