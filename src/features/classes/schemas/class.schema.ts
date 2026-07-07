import { z } from 'zod';

const currentYear = new Date().getFullYear();

export const classSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Nome da turma é obrigatório')
    .max(60, 'Nome deve ter no máximo 60 caracteres'),
  shift: z.enum(['morning', 'afternoon', 'night'], {
    message: 'Selecione um turno',
  }),
  academicYear: z
    .number({ message: 'Ano letivo inválido' })
    .int('Ano letivo inválido')
    .min(2000, 'Ano letivo deve ser a partir de 2000')
    .max(2100, 'Ano letivo deve ser até 2100'),
});

export type ClassFormData = z.infer<typeof classSchema>;

export const defaultClassValues: ClassFormData = {
  name: '',
  shift: 'morning',
  academicYear: currentYear,
};
