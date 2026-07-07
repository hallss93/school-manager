import { config as defaultConfig } from '@gluestack-ui/config';

import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

export const gluestackConfig = {
  ...defaultConfig,
  tokens: {
    ...defaultConfig.tokens,
    colors: {
      ...defaultConfig.tokens.colors,
      primary: colors.primary,
      primaryLight: colors.primaryLight,
      secondary: colors.secondary,
      background: colors.background,
      surface: colors.surface,
      textPrimary: colors.textPrimary,
      textSecondary: colors.textSecondary,
      error: colors.error,
      success: colors.success,
      border: colors.border,
      shiftMorning: colors.shiftMorning,
      shiftAfternoon: colors.shiftAfternoon,
      shiftNight: colors.shiftNight,
    },
    space: {
      ...defaultConfig.tokens.space,
      appXs: spacing.xs,
      appSm: spacing.sm,
      appMd: spacing.md,
      appLg: spacing.lg,
      appXl: spacing.xl,
      app2xl: spacing['2xl'],
    },
    fontSizes: {
      ...defaultConfig.tokens.fontSizes,
      appLabel: typography.fontSize.label,
      appBody: typography.fontSize.body,
      appBodyLg: typography.fontSize.bodyLg,
      appTitle: typography.fontSize.title,
      appHeading: typography.fontSize.heading,
    },
    fontWeights: {
      ...defaultConfig.tokens.fontWeights,
      appRegular: typography.fontWeight.regular,
      appMedium: typography.fontWeight.medium,
      appSemibold: typography.fontWeight.semibold,
      appBold: typography.fontWeight.bold,
    },
  },
};
