import { colors } from '@/shared/theme';

import type { Shift } from '../types';

type ShiftMeta = {
  value: Shift;
  label: string;
  color: string;
};

export const shiftOptions: ShiftMeta[] = [
  { value: 'morning', label: 'Manhã', color: colors.shiftMorning },
  { value: 'afternoon', label: 'Tarde', color: colors.shiftAfternoon },
  { value: 'night', label: 'Noite', color: colors.shiftNight },
];

const shiftMap = shiftOptions.reduce<Record<Shift, ShiftMeta>>(
  (acc, option) => {
    acc[option.value] = option;
    return acc;
  },
  {} as Record<Shift, ShiftMeta>,
);

export function getShiftLabel(shift: Shift): string {
  return shiftMap[shift]?.label ?? shift;
}

export function getShiftColor(shift: Shift): string {
  return shiftMap[shift]?.color ?? colors.textSecondary;
}
