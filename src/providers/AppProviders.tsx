import { GluestackUIProvider } from '@gluestack-ui/themed';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { PropsWithChildren } from 'react';

import { gluestackConfig } from '@/shared/theme';

import { GlobalNetworkErrorHandler } from './GlobalNetworkErrorHandler';
import { MirageProvider } from './MirageProvider';

export function AppProviders({ children }: Readonly<PropsWithChildren>) {
  return (
    <MirageProvider>
      <SafeAreaProvider>
        <GluestackUIProvider config={gluestackConfig}>
          <GlobalNetworkErrorHandler />
          {children}
        </GluestackUIProvider>
      </SafeAreaProvider>
    </MirageProvider>
  );
}
