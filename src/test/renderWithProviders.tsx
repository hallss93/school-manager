import type { ReactElement, ReactNode } from 'react';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { render, type RenderOptions } from '@testing-library/react-native';

import { gluestackConfig } from '@/shared/theme';

function Providers({ children }: { children: ReactNode }) {
  return (
    <GluestackUIProvider config={gluestackConfig}>
      {children}
    </GluestackUIProvider>
  );
}

/**
 * Renderiza um componente já embrulhado nos providers necessários
 * (tema do Gluestack UI), replicando o ambiente real do app nos testes.
 */
export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) {
  return render(ui, { wrapper: Providers, ...options });
}

export * from '@testing-library/react-native';
