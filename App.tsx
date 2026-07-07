import { StatusBar } from 'expo-status-bar';
import { Box, Text } from '@gluestack-ui/themed';
import { AppProviders } from '@/providers';

export default function App() {
  return (
    <AppProviders>
      <Box flex={1} justifyContent="center" alignItems="center" bg="$background">
        <Text size="xl" fontWeight="$appSemibold" color="$textPrimary">
          School Manager
        </Text>
        <StatusBar style="auto" />
      </Box>
    </AppProviders>
  );
}
