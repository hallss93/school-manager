export const API_BASE_URL = '';

export const endpoints = {
  schools: '/schools',
  school: (id: string) => `/schools/${id}`,
  schoolClasses: (schoolId: string) => `/schools/${schoolId}/classes`,
  class: (id: string) => `/classes/${id}`,
} as const;
