export interface ClassSummary {
  id: string;
  name: string;
}

export interface School {
  id: string;
  name: string;
  address: string;
  classes: ClassSummary[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateSchoolDTO {
  name: string;
  address: string;
}

export interface UpdateSchoolDTO extends Partial<CreateSchoolDTO> {}

export interface SchoolRecord {
  name: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}
