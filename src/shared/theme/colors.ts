export const colors = {
  primary: '#1E40AF',
  primaryLight: '#3B82F6',
  secondary: '#0F766E',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  error: '#DC2626',
  success: '#16A34A',
  border: '#E2E8F0',
  shiftMorning: '#F59E0B',
  shiftAfternoon: '#3B82F6',
  shiftNight: '#6366F1',
} as const;

export type AppColor = keyof typeof colors;
