import type { PropsWithChildren } from 'react';

import { makeServer } from '@/api/mirage';

if (__DEV__) {
  makeServer({ environment: 'development' });
}

export function MirageProvider({ children }: PropsWithChildren) {
  return children;
}
