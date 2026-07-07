import {
  Center,
  Spinner,
  Text,
  VStack,
} from '@gluestack-ui/themed';

type LoadingStateProps = {
  message?: string;
  fullScreen?: boolean;
};

export function LoadingState({
  message = 'Carregando...',
  fullScreen = true,
}: LoadingStateProps) {
  return (
    <Center flex={fullScreen ? 1 : undefined} py="$8" px="$6">
      <VStack space="md" alignItems="center">
        <Spinner size="large" color="$primary" accessibilityLabel={message} />
        {message ? (
          <Text size="sm" color="$textSecondary" textAlign="center">
            {message}
          </Text>
        ) : null}
      </VStack>
    </Center>
  );
}
