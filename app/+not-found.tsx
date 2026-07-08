import { Link, Stack } from 'expo-router';
import { Box, Text } from '@gluestack-ui/themed';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Página não encontrada' }} />
      <Box
        flex={1}
        justifyContent="center"
        alignItems="center"
        bg="$background"
        px="$6"
      >
        <Text size="xl" fontWeight="$appSemibold" color="$textPrimary" mb="$2">
          Página não encontrada
        </Text>
        <Text color="$textSecondary" mb="$6" textAlign="center">
          A rota que você tentou acessar não existe.
        </Text>
        <Link href="/">
          <Text color="$primary" fontWeight="$appMedium">
            Voltar ao início
          </Text>
        </Link>
      </Box>
    </>
  );
}
