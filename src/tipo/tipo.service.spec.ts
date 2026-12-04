import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TipoService } from './tipo.service';
import { Tipo } from './entities/tipo.entity';

describe('TipoService', () => {
  const repository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };
  let service: TipoService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TipoService,
        { provide: getRepositoryToken(Tipo), useValue: repository },
      ],
    }).compile();
    service = module.get(TipoService);
  });

  const tipo = () => ({
    id_tipo: 2,
    especie: 'Perro',
    descripcion_breve: null,
    raza: 'Mestiza',
  });

  it('creates a type and maps the response', async () => {
    const dto = {
      especie: 'Perro',
      descripcion_breve: 'Canino',
      raza: 'Mestiza',
    };
    const item = {
      ...tipo(),
      descripcion_breve: 'Canino',
      internal: 'not returned',
    };
    repository.create.mockReturnValueOnce(item);
    repository.save.mockResolvedValueOnce(item);

    await expect(service.create(dto)).resolves.toEqual({
      id_tipo: 2,
      especie: 'Perro',
      descripcion_breve: 'Canino',
      raza: 'Mestiza',
    });
    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(repository.save).toHaveBeenCalledWith(item);
  });

  it('finds all types ordered by id and maps the responses', async () => {
    repository.find.mockResolvedValueOnce([tipo()]);

    await expect(service.findAll()).resolves.toEqual([tipo()]);
    expect(repository.find).toHaveBeenCalledWith({
      order: { id_tipo: 'ASC' },
    });
  });

  it('finds one type by id and maps the response', async () => {
    repository.findOne.mockResolvedValueOnce(tipo());

    await expect(service.findOne(2)).resolves.toEqual(tipo());
    expect(repository.findOne).toHaveBeenCalledWith({
      where: { id_tipo: 2 },
    });
  });

  it('throws NotFoundException when the requested type does not exist', async () => {
    repository.findOne.mockResolvedValueOnce(null);

    await expect(service.findOne(404)).rejects.toThrow(
      new NotFoundException('Tipo #404 no encontrado'),
    );
  });

  it('updates and saves an existing type', async () => {
    const item = tipo();
    const dto = { raza: 'Labrador' };
    repository.findOne.mockResolvedValueOnce(item);
    repository.save.mockImplementationOnce((savedItem) =>
      Promise.resolve(savedItem),
    );

    await expect(service.update(2, dto)).resolves.toEqual({
      ...tipo(),
      raza: 'Labrador',
    });
    expect(repository.findOne).toHaveBeenCalledWith({
      where: { id_tipo: 2 },
    });
    expect(repository.save).toHaveBeenCalledWith(item);
  });

  it('does not save when updating a type that does not exist', async () => {
    repository.findOne.mockResolvedValueOnce(null);

    await expect(service.update(404, { raza: 'Labrador' })).rejects.toThrow(
      new NotFoundException('Tipo #404 no encontrado'),
    );
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('removes an existing type and returns its id', async () => {
    repository.findOne.mockResolvedValueOnce(tipo());
    repository.remove.mockResolvedValueOnce(tipo());

    await expect(service.remove(2)).resolves.toEqual({
      deleted: true,
      id: 2,
    });
    expect(repository.remove).toHaveBeenCalledWith(tipo());
  });
});
