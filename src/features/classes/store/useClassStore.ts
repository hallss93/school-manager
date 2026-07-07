import { create } from 'zustand';

import { ApiClientError } from '@/shared/types';

import { classRepository } from '../services';
import type { CreateClassDTO, SchoolClass, UpdateClassDTO } from '../types';

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError || error instanceof Error) {
    return error.message;
  }
  return fallback;
}

interface ClassState {
  classesBySchool: Record<string, SchoolClass[]>;
  isLoading: boolean;
  isMutating: boolean;
  error: string | null;
  fetchClasses: (schoolId: string) => Promise<void>;
  createClass: (schoolId: string, dto: CreateClassDTO) => Promise<SchoolClass>;
  updateClass: (
    schoolId: string,
    id: string,
    dto: UpdateClassDTO,
  ) => Promise<SchoolClass>;
  deleteClass: (schoolId: string, id: string) => Promise<void>;
}

export const useClassStore = create<ClassState>((set, get) => ({
  classesBySchool: {},
  isLoading: false,
  isMutating: false,
  error: null,

  async fetchClasses(schoolId) {
    set({ isLoading: true, error: null });

    try {
      const classes = await classRepository.listBySchool(schoolId);
      set((state) => ({
        classesBySchool: { ...state.classesBySchool, [schoolId]: classes },
        isLoading: false,
      }));
    } catch (error) {
      set({
        isLoading: false,
        error: getErrorMessage(error, 'Não foi possível carregar as turmas'),
      });
    }
  },

  async createClass(schoolId, dto) {
    set({ isMutating: true, error: null });

    try {
      const created = await classRepository.create(schoolId, dto);
      set((state) => ({
        classesBySchool: {
          ...state.classesBySchool,
          [schoolId]: [...(state.classesBySchool[schoolId] ?? []), created],
        },
        isMutating: false,
      }));
      return created;
    } catch (error) {
      const message = getErrorMessage(error, 'Não foi possível criar a turma');
      set({ isMutating: false, error: message });
      throw new Error(message);
    }
  },

  async updateClass(schoolId, id, dto) {
    set({ isMutating: true, error: null });

    try {
      const updated = await classRepository.update(id, dto);
      set((state) => ({
        classesBySchool: {
          ...state.classesBySchool,
          [schoolId]: (state.classesBySchool[schoolId] ?? []).map((item) =>
            item.id === id ? updated : item,
          ),
        },
        isMutating: false,
      }));
      return updated;
    } catch (error) {
      const message = getErrorMessage(error, 'Não foi possível atualizar a turma');
      set({ isMutating: false, error: message });
      throw new Error(message);
    }
  },

  async deleteClass(schoolId, id) {
    set({ isMutating: true, error: null });

    try {
      await classRepository.remove(id);
      set((state) => ({
        classesBySchool: {
          ...state.classesBySchool,
          [schoolId]: (state.classesBySchool[schoolId] ?? []).filter(
            (item) => item.id !== id,
          ),
        },
        isMutating: false,
      }));
    } catch (error) {
      const message = getErrorMessage(error, 'Não foi possível excluir a turma');
      set({ isMutating: false, error: message });
      throw new Error(message);
    }
  },
}));
