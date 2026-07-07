import { router } from 'expo-router';
import type { ReactNode } from 'react';
import {
  Box,
  ChevronLeftIcon,
  Heading,
  HStack,
  Icon,
  Pressable,
} from '@gluestack-ui/themed';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type AppHeaderProps = {
  title: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightAction?: ReactNode;
};

export function AppHeader({
  title,
  showBack = false,
  onBackPress,
  rightAction,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
      return;
    }

    if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <Box
      bg="$surface"
      borderBottomWidth={1}
      borderBottomColor="$border"
      pt={insets.top}
      px="$4"
      pb="$3"
    >
      <HStack alignItems="center" justifyContent="space-between" minHeight={44}>
        <HStack alignItems="center" flex={1}>
          {showBack ? (
            <Pressable
              onPress={handleBackPress}
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              hitSlop={8}
              mr="$2"
              p="$1"
            >
              <Icon as={ChevronLeftIcon} size="xl" color="$primary" />
            </Pressable>
          ) : (
            <Box w={28} />
          )}

          <Heading
            size="md"
            color="$textPrimary"
            numberOfLines={1}
            flex={1}
            fontWeight="$appSemibold"
          >
            {title}
          </Heading>
        </HStack>

        <Box minWidth={28} alignItems="flex-end">
          {rightAction}
        </Box>
      </HStack>
    </Box>
  );
}
