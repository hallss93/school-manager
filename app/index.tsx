import { Box, Text } from '@gluestack-ui/themed';

export default function IndexScreen() {
  return (
    <Box flex={1} justifyContent="center" alignItems="center" bg="$background">
      <Text size="xl" fontWeight="$appSemibold" color="$textPrimary">
        School Manager
      </Text>
    </Box>
  );
}
