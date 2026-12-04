import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TipoCitaService } from './tipo_cita.service';
import { TipoCita } from './entities/tipo_cita.entity';

describe('TipoCitaService', () => {
  const repository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };
  let service: TipoCitaService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TipoCitaService,
        { provide: getRepositoryToken(TipoCita), useValue: repository },
      ],
    }).compile();
    service = module.get(TipoCitaService);
  });

  const tipoCita = () => ({
    id_tipocita: 3,
    nombre_cita: 'Consulta',
    duracion_estimada: 30,
    requisitos_previos: null,
  });

  it('creates an appointment type and maps the response', async () => {
    const dto = {
      nombre_cita: 'Consulta',
      duracion_estimada: 30,
      requisitos_previos: 'Llevar cartilla',
    };
    const item = {
      ...tipoCita(),
      requisitos_previos: 'Llevar cartilla',
      internal: 'not returned',
    };
    repository.create.mockReturnValueOnce(item);
    repository.save.mockResolvedValueOnce(item);

    await expect(service.create(dto)).resolves.toEqual({
      ...tipoCita(),
      requisitos_previos: 'Llevar cartilla',
    });
    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(repository.save).toHaveBeenCalledWith(item);
  });

  it('finds all appointment types ordered by id and maps the responses', async () => {
    repository.find.mockResolvedValueOnce([tipoCita()]);

    await expect(service.findAll()).resolves.toEqual([tipoCita()]);
    expect(repository.find).toHaveBeenCalledWith({
      order: { id_tipocita: 'ASC' },
    });
  });

  it('finds one appointment type by id and maps the response', async () => {
    repository.findOne.mockResolvedValueOnce(tipoCita());

    await expect(service.findOne(3)).resolves.toEqual(tipoCita());
    expect(repository.findOne).toHaveBeenCalledWith({
      where: { id_tipocita: 3 },
    });
  });

  it('throws NotFoundException when the requested appointment type does not exist', async () => {
    repository.findOne.mockResolvedValueOnce(null);

    await expect(service.findOne(404)).rejects.toThrow(
      new NotFoundException('Tipo de cita #404 no encontrado'),
    );
  });

  it('updates and saves an existing appointment type', async () => {
    const item = tipoCita();
    const dto = { duracion_estimada: 45 };
    repository.findOne.mockResolvedValueOnce(item);
    repository.save.mockImplementationOnce((savedItem) =>
      Promise.resolve(savedItem),
    );

    await expect(service.update(3, dto)).resolves.toEqual({
      ...tipoCita(),
      duracion_estimada: 45,
    });
    expect(repository.findOne).toHaveBeenCalledWith({
      where: { id_tipocita: 3 },
    });
    expect(repository.save).toHaveBeenCalledWith(item);
  });

  it('does not save when updating an appointment type that does not exist', async () => {
    repository.findOne.mockResolvedValueOnce(null);

    await expect(
      service.update(404, { duracion_estimada: 45 }),
    ).rejects.toThrow(new NotFoundException('Tipo de cita #404 no encontrado'));
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('removes an existing appointment type and returns its id', async () => {
    repository.findOne.mockResolvedValueOnce(tipoCita());
    repository.remove.mockResolvedValueOnce(tipoCita());

    await expect(service.remove(3)).resolves.toEqual({
      deleted: true,
      id: 3,
    });
    expect(repository.remove).toHaveBeenCalledWith(tipoCita());
  });
});
