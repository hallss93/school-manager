export type Shift = 'morning' | 'afternoon' | 'night';

export interface SchoolClass {
  id: string;
  schoolId: string;
  name: string;
  shift: Shift;
  academicYear: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClassDTO {
  name: string;
  shift: Shift;
  academicYear: number;
}

export type UpdateClassDTO = Partial<CreateClassDTO>;

export interface SchoolClassRecord {
  schoolId: string;
  name: string;
  shift: Shift;
  academicYear: number;
  createdAt: string;
  updatedAt: string;
}
