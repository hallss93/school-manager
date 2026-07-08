import { useSchoolStore } from '@/features/schools/store';

import { classRepository } from '../../services';
import type { SchoolClass } from '../../types';
import { useClassStore } from '../useClassStore';

jest.mock('../../services', () => ({
  classRepository: {
    listBySchool: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  },
}));

const mockedRepo = classRepository as jest.Mocked<typeof classRepository>;

function makeClass(overrides: Partial<SchoolClass> = {}): SchoolClass {
  return {
    id: 'c1',
    schoolId: 's1',
    name: 'Turma A',
    shift: 'morning',
    academicYear: 2026,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('useClassStore', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useClassStore.setState({
      classesBySchool: {},
      isLoading: false,
      isMutating: false,
      error: null,
    });
    useSchoolStore.setState({
      schools: [
        {
          id: 's1',
          name: 'Escola Central',
          address: 'Rua das Flores, 123',
          classes: [],
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
    });
  });

  describe('fetchClasses', () => {
    it('carrega as turmas de uma escola', async () => {
      const classes = [makeClass()];
      mockedRepo.listBySchool.mockResolvedValueOnce(classes);

      await useClassStore.getState().fetchClasses('s1');

      const state = useClassStore.getState();
      expect(state.classesBySchool.s1).toEqual(classes);
      expect(state.isLoading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('sincroniza o resumo de turmas na escola', async () => {
      mockedRepo.listBySchool.mockResolvedValueOnce([makeClass()]);

      await useClassStore.getState().fetchClasses('s1');

      expect(useSchoolStore.getState().schools[0].classes).toEqual([
        { id: 'c1', name: 'Turma A' },
      ]);
    });

    it('define erro quando a busca falha', async () => {
      mockedRepo.listBySchool.mockRejectedValueOnce(new Error('offline'));

      await useClassStore.getState().fetchClasses('s1');

      expect(useClassStore.getState().error).toBe('offline');
    });
  });

  describe('createClass', () => {
    it('adiciona a turma criada ao mapa da escola', async () => {
      const created = makeClass({ id: 'c2', name: 'Turma B' });
      mockedRepo.create.mockResolvedValueOnce(created);

      const result = await useClassStore.getState().createClass('s1', {
        name: 'Turma B',
        shift: 'afternoon',
        academicYear: 2026,
      });

      expect(result).toEqual(created);
      expect(useClassStore.getState().classesBySchool.s1).toContainEqual(
        created,
      );
    });

    it('lança erro e registra a mensagem quando falha', async () => {
      mockedRepo.create.mockRejectedValueOnce(new Error('falhou'));

      await expect(
        useClassStore.getState().createClass('s1', {
          name: 'Turma B',
          shift: 'night',
          academicYear: 2026,
        }),
      ).rejects.toThrow('falhou');

      expect(useClassStore.getState().error).toBe('falhou');
    });
  });

  describe('updateClass', () => {
    it('substitui a turma existente pela versão atualizada', async () => {
      useClassStore.setState({ classesBySchool: { s1: [makeClass()] } });
      const updated = makeClass({ name: 'Turma Atualizada' });
      mockedRepo.update.mockResolvedValueOnce(updated);

      await useClassStore
        .getState()
        .updateClass('s1', 'c1', { name: 'Turma Atualizada' });

      expect(useClassStore.getState().classesBySchool.s1[0].name).toBe(
        'Turma Atualizada',
      );
    });

    it('lança erro e registra a mensagem quando falha', async () => {
      useClassStore.setState({ classesBySchool: { s1: [makeClass()] } });
      mockedRepo.update.mockRejectedValueOnce(new Error('erro update'));

      await expect(
        useClassStore.getState().updateClass('s1', 'c1', { name: 'X' }),
      ).rejects.toThrow('erro update');

      expect(useClassStore.getState().error).toBe('erro update');
      expect(useClassStore.getState().isMutating).toBe(false);
    });
  });

  describe('deleteClass', () => {
    it('remove a turma do mapa da escola', async () => {
      useClassStore.setState({ classesBySchool: { s1: [makeClass()] } });
      mockedRepo.remove.mockResolvedValueOnce(undefined);

      await useClassStore.getState().deleteClass('s1', 'c1');

      expect(useClassStore.getState().classesBySchool.s1).toEqual([]);
    });

    it('lança erro e registra a mensagem quando falha', async () => {
      useClassStore.setState({ classesBySchool: { s1: [makeClass()] } });
      mockedRepo.remove.mockRejectedValueOnce(new Error('erro delete'));

      await expect(
        useClassStore.getState().deleteClass('s1', 'c1'),
      ).rejects.toThrow('erro delete');

      expect(useClassStore.getState().error).toBe('erro delete');
      expect(useClassStore.getState().classesBySchool.s1).toHaveLength(1);
    });
  });
});
