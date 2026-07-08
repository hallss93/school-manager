import { ApiClientError } from '@/shared/types';

import { schoolRepository } from '../../services';
import type { School } from '../../types';
import { useSchoolStore } from '../useSchoolStore';

jest.mock('../../services', () => ({
  schoolRepository: {
    list: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  },
}));

const mockedRepo = schoolRepository as jest.Mocked<typeof schoolRepository>;

function makeSchool(overrides: Partial<School> = {}): School {
  return {
    id: 's1',
    name: 'Escola Central',
    address: 'Rua das Flores, 123',
    classes: [],
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('useSchoolStore', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useSchoolStore.setState({
      schools: [],
      isLoading: false,
      isMutating: false,
      error: null,
    });
  });

  describe('fetchSchools', () => {
    it('carrega as escolas com sucesso', async () => {
      const schools = [makeSchool()];
      mockedRepo.list.mockResolvedValueOnce(schools);

      await useSchoolStore.getState().fetchSchools();

      const state = useSchoolStore.getState();
      expect(state.schools).toEqual(schools);
      expect(state.isLoading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('define mensagem de erro quando a busca falha', async () => {
      mockedRepo.list.mockRejectedValueOnce(new Error('offline'));

      await useSchoolStore.getState().fetchSchools();

      const state = useSchoolStore.getState();
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('offline');
      expect(state.schools).toEqual([]);
    });
  });

  describe('createSchool', () => {
    it('adiciona a nova escola à lista', async () => {
      const created = makeSchool({ id: 's2', name: 'Escola Nova' });
      mockedRepo.create.mockResolvedValueOnce(created);

      const result = await useSchoolStore
        .getState()
        .createSchool({ name: 'Escola Nova', address: 'Av. Brasil, 500' });

      expect(result).toEqual(created);
      expect(useSchoolStore.getState().schools).toContainEqual(created);
    });

    it('lança erro e registra a mensagem quando falha', async () => {
      mockedRepo.create.mockRejectedValueOnce(new Error('falhou'));

      await expect(
        useSchoolStore
          .getState()
          .createSchool({ name: 'X', address: 'Rua Y, 1' }),
      ).rejects.toThrow('falhou');

      expect(useSchoolStore.getState().error).toBe('falhou');
      expect(useSchoolStore.getState().isMutating).toBe(false);
    });
  });

  describe('updateSchool', () => {
    it('substitui a escola existente pela versão atualizada', async () => {
      useSchoolStore.setState({ schools: [makeSchool()] });
      const updated = makeSchool({ name: 'Escola Atualizada' });
      mockedRepo.update.mockResolvedValueOnce(updated);

      const result = await useSchoolStore
        .getState()
        .updateSchool('s1', { name: 'Escola Atualizada' });

      expect(result).toEqual(updated);
      expect(useSchoolStore.getState().schools[0].name).toBe(
        'Escola Atualizada',
      );
    });

    it('lança erro e registra a mensagem quando falha', async () => {
      useSchoolStore.setState({ schools: [makeSchool()] });
      mockedRepo.update.mockRejectedValueOnce(new Error('erro update'));

      await expect(
        useSchoolStore.getState().updateSchool('s1', { name: 'X' }),
      ).rejects.toThrow('erro update');

      expect(useSchoolStore.getState().error).toBe('erro update');
      expect(useSchoolStore.getState().isMutating).toBe(false);
    });
  });

  describe('deleteSchool', () => {
    it('remove a escola da lista', async () => {
      useSchoolStore.setState({ schools: [makeSchool()] });
      mockedRepo.remove.mockResolvedValueOnce(undefined);

      await useSchoolStore.getState().deleteSchool('s1');

      expect(useSchoolStore.getState().schools).toEqual([]);
    });

    it('lança erro e registra a mensagem quando falha', async () => {
      useSchoolStore.setState({ schools: [makeSchool()] });
      mockedRepo.remove.mockRejectedValueOnce(new Error('erro delete'));

      await expect(
        useSchoolStore.getState().deleteSchool('s1'),
      ).rejects.toThrow('erro delete');

      expect(useSchoolStore.getState().error).toBe('erro delete');
      expect(useSchoolStore.getState().schools).toHaveLength(1);
    });
  });

  describe('tratamento de mensagens de erro', () => {
    it('usa a mensagem de um ApiClientError', async () => {
      mockedRepo.list.mockRejectedValueOnce(
        new ApiClientError('Servidor indisponível', 503),
      );

      await useSchoolStore.getState().fetchSchools();

      expect(useSchoolStore.getState().error).toBe('Servidor indisponível');
    });

    it('usa mensagem de fallback para erros desconhecidos', async () => {
      mockedRepo.list.mockRejectedValueOnce('falha string');

      await useSchoolStore.getState().fetchSchools();

      expect(useSchoolStore.getState().error).toBe(
        'Não foi possível carregar as escolas',
      );
    });
  });

  describe('syncSchoolClasses', () => {
    it('atualiza o resumo de turmas de uma escola', () => {
      useSchoolStore.setState({ schools: [makeSchool()] });

      useSchoolStore
        .getState()
        .syncSchoolClasses('s1', [{ id: 'c1', name: 'Turma A' }]);

      expect(useSchoolStore.getState().schools[0].classes).toEqual([
        { id: 'c1', name: 'Turma A' },
      ]);
    });
  });
});
