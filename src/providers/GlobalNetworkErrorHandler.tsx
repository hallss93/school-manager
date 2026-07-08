import { useEffect } from 'react';

import { subscribeToNetworkErrors } from '@/api/networkErrorBus';
import { useAppToast } from '@/shared/hooks';

export function GlobalNetworkErrorHandler() {
  const { showToast } = useAppToast();

  useEffect(() => {
    const unsubscribe = subscribeToNetworkErrors((error) => {
      showToast({
        title: 'Sem conexão',
        description: error.message,
        variant: 'error',
      });
    });

    return unsubscribe;
  }, [showToast]);

  return null;
}
