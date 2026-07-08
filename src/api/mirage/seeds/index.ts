import type { Server } from 'miragejs';

import type { SchoolClassRecord } from '@/features/classes/types';
import type { SchoolRecord } from '@/features/schools/types';

type SeedClass = Omit<SchoolClassRecord, 'createdAt' | 'updatedAt'>;

type SeedSchool = Omit<SchoolRecord, 'createdAt' | 'updatedAt'> & {
  classes: SeedClass[];
};

const seedData: SeedSchool[] = [
  {
    name: 'EMEF João da Silva',
    address: 'Rua das Flores, 123 - Centro',
    classes: [
      { schoolId: '', name: '5º Ano A', shift: 'morning', academicYear: 2026 },
      {
        schoolId: '',
        name: '5º Ano B',
        shift: 'afternoon',
        academicYear: 2026,
      },
      { schoolId: '', name: '6º Ano A', shift: 'morning', academicYear: 2026 },
    ],
  },
  {
    name: 'EMEI Maria Santos',
    address: 'Av. Brasil, 456 - Jardim América',
    classes: [
      {
        schoolId: '',
        name: 'Maternal II',
        shift: 'morning',
        academicYear: 2026,
      },
      { schoolId: '', name: 'Pré I', shift: 'afternoon', academicYear: 2026 },
    ],
  },
  {
    name: 'EMEF Dom Pedro II',
    address: 'Rua XV de Novembro, 789 - Vila Nova',
    classes: [
      { schoolId: '', name: '7º Ano A', shift: 'morning', academicYear: 2026 },
      {
        schoolId: '',
        name: '7º Ano B',
        shift: 'afternoon',
        academicYear: 2026,
      },
      { schoolId: '', name: '8º Ano A', shift: 'night', academicYear: 2026 },
      { schoolId: '', name: '9º Ano A', shift: 'morning', academicYear: 2026 },
    ],
  },
];

export function runSeeds(server: Server) {
  const timestamp = new Date().toISOString();

  seedData.forEach((schoolSeed) => {
    const school = server.create('school', {
      name: schoolSeed.name,
      address: schoolSeed.address,
      createdAt: timestamp,
      updatedAt: timestamp,
    } as Record<string, unknown>);

    schoolSeed.classes.forEach((classSeed) => {
      server.create('schoolClass', {
        schoolId: school.id,
        name: classSeed.name,
        shift: classSeed.shift,
        academicYear: classSeed.academicYear,
        createdAt: timestamp,
        updatedAt: timestamp,
      } as Record<string, unknown>);
    });
  });
}
