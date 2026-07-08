import { apiClient } from '@/api';

import { classRepository } from '../classRepository';
import type { SchoolClass } from '../../types';

jest.mock('@/api', () => ({
  apiClient: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
  endpoints: {
    schools: '/schools',
    school: (id: string) => `/schools/${id}`,
    schoolClasses: (schoolId: string) => `/schools/${schoolId}/classes`,
    class: (id: string) => `/classes/${id}`,
  },
}));

const mockedClient = apiClient as jest.Mocked<typeof apiClient>;

const schoolClass: SchoolClass = {
  id: 'c1',
  schoolId: 's1',
  name: 'Turma A',
  shift: 'morning',
  academicYear: 2026,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('classRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('listBySchool() busca as turmas de uma escola', async () => {
    mockedClient.get.mockResolvedValueOnce({ data: [schoolClass] });

    const result = await classRepository.listBySchool('s1');

    expect(mockedClient.get).toHaveBeenCalledWith('/schools/s1/classes');
    expect(result).toEqual([schoolClass]);
  });

  it('create() envia POST para /schools/:id/classes com o DTO', async () => {
    const dto = {
      name: 'Turma B',
      shift: 'afternoon' as const,
      academicYear: 2026,
    };
    mockedClient.post.mockResolvedValueOnce({ data: schoolClass });

    const result = await classRepository.create('s1', dto);

    expect(mockedClient.post).toHaveBeenCalledWith('/schools/s1/classes', dto);
    expect(result).toEqual(schoolClass);
  });

  it('update() envia PUT para /classes/:id com o DTO', async () => {
    const dto = { name: 'Turma Renomeada' };
    mockedClient.put.mockResolvedValueOnce({ data: schoolClass });

    const result = await classRepository.update('c1', dto);

    expect(mockedClient.put).toHaveBeenCalledWith('/classes/c1', dto);
    expect(result).toEqual(schoolClass);
  });

  it('remove() envia DELETE para /classes/:id', async () => {
    mockedClient.delete.mockResolvedValueOnce({ data: { id: 'c1' } });

    await classRepository.remove('c1');

    expect(mockedClient.delete).toHaveBeenCalledWith('/classes/c1');
  });

  it('propaga erros do apiClient', async () => {
    mockedClient.post.mockRejectedValueOnce(new Error('falha de rede'));

    await expect(
      classRepository.create('s1', {
        name: 'Turma B',
        shift: 'night',
        academicYear: 2026,
      }),
    ).rejects.toThrow('falha de rede');
  });
});
