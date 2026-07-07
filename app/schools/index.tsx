import { Box } from '@gluestack-ui/themed';

import { AppHeader, EmptyState } from '@/shared/components';

export default function SchoolsScreen() {
  return (
    <Box flex={1} bg="$background">
      <AppHeader title="Escolas Públicas" />
      <EmptyState
        title="Nenhuma escola cadastrada"
        description="O módulo de escolas será implementado em breve."
      />
    </Box>
  );
}
