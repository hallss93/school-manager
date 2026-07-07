import { z } from 'zod';

export const schoolSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Nome deve ter ao menos 3 caracteres')
    .max(120, 'Nome deve ter no máximo 120 caracteres'),
  address: z
    .string()
    .trim()
    .min(5, 'Endereço é obrigatório')
    .max(200, 'Endereço deve ter no máximo 200 caracteres'),
});

export type SchoolFormData = z.infer<typeof schoolSchema>;
