import { schoolSchema } from '../school.schema';

describe('schoolSchema', () => {
  it('valida uma escola com dados corretos', () => {
    const result = schoolSchema.safeParse({
      name: 'Escola Municipal Central',
      address: 'Rua das Flores, 123',
    });

    expect(result.success).toBe(true);
  });

  it('remove espaços em branco das extremidades (trim)', () => {
    const result = schoolSchema.safeParse({
      name: '  Escola Nova  ',
      address: '  Avenida Brasil, 500  ',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Escola Nova');
      expect(result.data.address).toBe('Avenida Brasil, 500');
    }
  });

  it('rejeita nome com menos de 3 caracteres', () => {
    const result = schoolSchema.safeParse({
      name: 'AB',
      address: 'Rua das Flores, 123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Nome deve ter ao menos 3 caracteres',
      );
    }
  });

  it('rejeita nome com mais de 120 caracteres', () => {
    const result = schoolSchema.safeParse({
      name: 'A'.repeat(121),
      address: 'Rua das Flores, 123',
    });

    expect(result.success).toBe(false);
  });

  it('rejeita endereço com menos de 5 caracteres', () => {
    const result = schoolSchema.safeParse({
      name: 'Escola Central',
      address: 'Rua',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Endereço é obrigatório');
    }
  });

  it('rejeita endereço com mais de 200 caracteres', () => {
    const result = schoolSchema.safeParse({
      name: 'Escola Central',
      address: 'A'.repeat(201),
    });

    expect(result.success).toBe(false);
  });

  it('rejeita campos ausentes', () => {
    const result = schoolSchema.safeParse({});

    expect(result.success).toBe(false);
  });
});
