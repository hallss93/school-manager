import { classSchema, defaultClassValues } from '../class.schema';

describe('classSchema', () => {
  const validClass = {
    name: 'Turma A',
    shift: 'morning' as const,
    academicYear: 2026,
  };

  it('valida uma turma com dados corretos', () => {
    const result = classSchema.safeParse(validClass);
    expect(result.success).toBe(true);
  });

  it('aceita os três turnos válidos', () => {
    for (const shift of ['morning', 'afternoon', 'night'] as const) {
      const result = classSchema.safeParse({ ...validClass, shift });
      expect(result.success).toBe(true);
    }
  });

  it('rejeita turno inválido', () => {
    const result = classSchema.safeParse({ ...validClass, shift: 'dawn' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Selecione um turno');
    }
  });

  it('rejeita nome com menos de 2 caracteres', () => {
    const result = classSchema.safeParse({ ...validClass, name: 'A' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Nome da turma é obrigatório',
      );
    }
  });

  it('rejeita nome com mais de 60 caracteres', () => {
    const result = classSchema.safeParse({
      ...validClass,
      name: 'A'.repeat(61),
    });

    expect(result.success).toBe(false);
  });

  it('rejeita ano letivo não inteiro', () => {
    const result = classSchema.safeParse({
      ...validClass,
      academicYear: 2026.5,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Ano letivo inválido');
    }
  });

  it('rejeita ano letivo abaixo de 2000', () => {
    const result = classSchema.safeParse({
      ...validClass,
      academicYear: 1999,
    });

    expect(result.success).toBe(false);
  });

  it('rejeita ano letivo acima de 2100', () => {
    const result = classSchema.safeParse({
      ...validClass,
      academicYear: 2101,
    });

    expect(result.success).toBe(false);
  });

  it('rejeita ano letivo não numérico', () => {
    const result = classSchema.safeParse({
      ...validClass,
      academicYear: 'dois mil',
    });

    expect(result.success).toBe(false);
  });
});

describe('defaultClassValues', () => {
  it('usa o ano corrente, turno da manhã e nome vazio como padrão', () => {
    expect(defaultClassValues.academicYear).toBe(new Date().getFullYear());
    expect(defaultClassValues.shift).toBe('morning');
    expect(defaultClassValues.name).toBe('');
  });

  it('passa na validação após o nome ser preenchido', () => {
    const result = classSchema.safeParse({
      ...defaultClassValues,
      name: 'Turma A',
    });
    expect(result.success).toBe(true);
  });
});
