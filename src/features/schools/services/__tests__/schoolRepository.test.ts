import { apiClient } from '@/api';

import { schoolRepository } from '../schoolRepository';
import type { School } from '../../types';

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

const school: School = {
  id: 's1',
  name: 'Escola Central',
  address: 'Rua das Flores, 123',
  classes: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('schoolRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('list() busca a coleção de escolas em /schools', async () => {
    mockedClient.get.mockResolvedValueOnce({ data: [school] });

    const result = await schoolRepository.list();

    expect(mockedClient.get).toHaveBeenCalledWith('/schools');
    expect(result).toEqual([school]);
  });

  it('getById() busca uma escola pelo id', async () => {
    mockedClient.get.mockResolvedValueOnce({ data: school });

    const result = await schoolRepository.getById('s1');

    expect(mockedClient.get).toHaveBeenCalledWith('/schools/s1');
    expect(result).toEqual(school);
  });

  it('create() envia POST para /schools com o DTO', async () => {
    const dto = { name: 'Escola Nova', address: 'Av. Brasil, 500' };
    mockedClient.post.mockResolvedValueOnce({ data: school });

    const result = await schoolRepository.create(dto);

    expect(mockedClient.post).toHaveBeenCalledWith('/schools', dto);
    expect(result).toEqual(school);
  });

  it('update() envia PUT para /schools/:id com o DTO', async () => {
    const dto = { name: 'Escola Renomeada' };
    mockedClient.put.mockResolvedValueOnce({ data: school });

    const result = await schoolRepository.update('s1', dto);

    expect(mockedClient.put).toHaveBeenCalledWith('/schools/s1', dto);
    expect(result).toEqual(school);
  });

  it('remove() envia DELETE para /schools/:id', async () => {
    mockedClient.delete.mockResolvedValueOnce({ data: { id: 's1' } });

    await schoolRepository.remove('s1');

    expect(mockedClient.delete).toHaveBeenCalledWith('/schools/s1');
  });

  it('propaga erros do apiClient', async () => {
    mockedClient.get.mockRejectedValueOnce(new Error('falha de rede'));

    await expect(schoolRepository.list()).rejects.toThrow('falha de rede');
  });
});
