import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { zustandStorage } from '@/shared/store';
import { ApiClientError } from '@/shared/types';

import { schoolRepository } from '../services';
import type {
  ClassSummary,
  CreateSchoolDTO,
  School,
  UpdateSchoolDTO,
} from '../types';

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiClientError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

interface SchoolState {
  schools: School[];
  isLoading: boolean;
  isMutating: boolean;
  error: string | null;
  fetchSchools: () => Promise<void>;
  createSchool: (dto: CreateSchoolDTO) => Promise<School>;
  updateSchool: (id: string, dto: UpdateSchoolDTO) => Promise<School>;
  deleteSchool: (id: string) => Promise<void>;
  syncSchoolClasses: (schoolId: string, classes: ClassSummary[]) => void;
}

export const useSchoolStore = create<SchoolState>()(
  persist(
    (set, get) => ({
      schools: [],
      isLoading: false,
      isMutating: false,
      error: null,

      async fetchSchools() {
        set({ isLoading: true, error: null });

        try {
          const schools = await schoolRepository.list();
          set({ schools, isLoading: false });
        } catch (error) {
          set({
            isLoading: false,
            error: getErrorMessage(
              error,
              'Não foi possível carregar as escolas',
            ),
          });
        }
      },

      async createSchool(dto) {
        set({ isMutating: true, error: null });

        try {
          const school = await schoolRepository.create(dto);
          set({ schools: [...get().schools, school], isMutating: false });
          return school;
        } catch (error) {
          const message = getErrorMessage(
            error,
            'Não foi possível criar a escola',
          );
          set({ isMutating: false, error: message });
          throw new Error(message);
        }
      },

      async updateSchool(id, dto) {
        set({ isMutating: true, error: null });

        try {
          const updated = await schoolRepository.update(id, dto);
          set({
            schools: get().schools.map((school) =>
              school.id === id ? updated : school,
            ),
            isMutating: false,
          });
          return updated;
        } catch (error) {
          const message = getErrorMessage(
            error,
            'Não foi possível atualizar a escola',
          );
          set({ isMutating: false, error: message });
          throw new Error(message);
        }
      },

      async deleteSchool(id) {
        set({ isMutating: true, error: null });

        try {
          await schoolRepository.remove(id);
          set({
            schools: get().schools.filter((school) => school.id !== id),
            isMutating: false,
          });
        } catch (error) {
          const message = getErrorMessage(
            error,
            'Não foi possível excluir a escola',
          );
          set({ isMutating: false, error: message });
          throw new Error(message);
        }
      },

      syncSchoolClasses(schoolId, classes) {
        set((state) => ({
          schools: state.schools.map((school) =>
            school.id === schoolId ? { ...school, classes } : school,
          ),
        }));
      },
    }),
    {
      name: 'school-store',
      storage: zustandStorage,
      partialize: (state) => ({ schools: state.schools }),
    },
  ),
);
