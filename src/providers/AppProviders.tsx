import { GluestackUIProvider } from '@gluestack-ui/themed';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { PropsWithChildren } from 'react';

import { gluestackConfig } from '@/shared/theme';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <GluestackUIProvider config={gluestackConfig}>{children}</GluestackUIProvider>
    </SafeAreaProvider>
  );
}
