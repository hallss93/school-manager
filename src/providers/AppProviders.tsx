import { GluestackUIProvider } from '@gluestack-ui/themed';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { PropsWithChildren } from 'react';

import { gluestackConfig } from '@/shared/theme';

import { MirageProvider } from './MirageProvider';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <MirageProvider>
      <SafeAreaProvider>
        <GluestackUIProvider config={gluestackConfig}>{children}</GluestackUIProvider>
      </SafeAreaProvider>
    </MirageProvider>
  );
}
