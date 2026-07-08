import { colors } from '@/shared/theme';

import { getShiftColor, getShiftLabel, shiftOptions } from '../shift';

describe('shift utils', () => {
  it('expõe as três opções de turno', () => {
    expect(shiftOptions).toHaveLength(3);
    expect(shiftOptions.map((option) => option.value)).toEqual([
      'morning',
      'afternoon',
      'night',
    ]);
  });

  describe('getShiftLabel', () => {
    it('retorna os rótulos em português', () => {
      expect(getShiftLabel('morning')).toBe('Manhã');
      expect(getShiftLabel('afternoon')).toBe('Tarde');
      expect(getShiftLabel('night')).toBe('Noite');
    });
  });

  describe('getShiftColor', () => {
    it('retorna a cor correspondente ao turno', () => {
      expect(getShiftColor('morning')).toBe(colors.shiftMorning);
      expect(getShiftColor('afternoon')).toBe(colors.shiftAfternoon);
      expect(getShiftColor('night')).toBe(colors.shiftNight);
    });
  });
});
