import { apiClient, endpoints } from '@/api';

import type { CreateClassDTO, SchoolClass, UpdateClassDTO } from '../types';

export interface ClassRepository {
  listBySchool(schoolId: string): Promise<SchoolClass[]>;
  create(schoolId: string, dto: CreateClassDTO): Promise<SchoolClass>;
  update(id: string, dto: UpdateClassDTO): Promise<SchoolClass>;
  remove(id: string): Promise<void>;
}

export const classRepository: ClassRepository = {
  async listBySchool(schoolId) {
    const { data } = await apiClient.get<SchoolClass[]>(
      endpoints.schoolClasses(schoolId),
    );
    return data;
  },

  async create(schoolId, dto) {
    const { data } = await apiClient.post<SchoolClass>(
      endpoints.schoolClasses(schoolId),
      dto,
    );
    return data;
  },

  async update(id, dto) {
    const { data } = await apiClient.put<SchoolClass>(endpoints.class(id), dto);
    return data;
  },

  async remove(id) {
    await apiClient.delete<{ id: string }>(endpoints.class(id));
  },
};
