import { apiClient, endpoints } from '@/api';

import type {
  CreateSchoolDTO,
  School,
  UpdateSchoolDTO,
} from '../types';

export interface SchoolRepository {
  list(): Promise<School[]>;
  getById(id: string): Promise<School>;
  create(dto: CreateSchoolDTO): Promise<School>;
  update(id: string, dto: UpdateSchoolDTO): Promise<School>;
  remove(id: string): Promise<void>;
}

export const schoolRepository: SchoolRepository = {
  async list() {
    const { data } = await apiClient.get<School[]>(endpoints.schools);
    return data;
  },

  async getById(id) {
    const { data } = await apiClient.get<School>(endpoints.school(id));
    return data;
  },

  async create(dto) {
    const { data } = await apiClient.post<School>(endpoints.schools, dto);
    return data;
  },

  async update(id, dto) {
    const { data } = await apiClient.put<School>(endpoints.school(id), dto);
    return data;
  },

  async remove(id) {
    await apiClient.delete<{ id: string }>(endpoints.school(id));
  },
};
