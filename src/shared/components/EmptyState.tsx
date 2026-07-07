import {
  Box,
  Button,
  ButtonText,
  Center,
  Text,
  VStack,
} from '@gluestack-ui/themed';

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <Center flex={1} px="$6" py="$8">
      <VStack space="md" alignItems="center" maxWidth={320}>
        <Text
          size="lg"
          fontWeight="$appSemibold"
          color="$textPrimary"
          textAlign="center"
        >
          {title}
        </Text>

        {description ? (
          <Text size="sm" color="$textSecondary" textAlign="center">
            {description}
          </Text>
        ) : null}

        {actionLabel && onAction ? (
          <Box mt="$2">
            <Button
              onPress={onAction}
              bg="$primary"
              borderRadius="$md"
              accessibilityRole="button"
              accessibilityLabel={actionLabel}
            >
              <ButtonText>{actionLabel}</ButtonText>
            </Button>
          </Box>
        ) : null}
      </VStack>
    </Center>
  );
}
