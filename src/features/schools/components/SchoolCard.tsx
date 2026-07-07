import {
  Badge,
  BadgeText,
  Box,
  ChevronRightIcon,
  HStack,
  Icon,
  Pressable,
  Text,
  VStack,
} from '@gluestack-ui/themed';

import type { School } from '../types';

type SchoolCardProps = Readonly<{
  school: School;
  onPress?: (school: School) => void;
}>;

function pluralizeClasses(count: number): string {
  return count === 1 ? '1 turma' : `${count} turmas`;
}

export function SchoolCard({ school, onPress }: SchoolCardProps) {
  const classCount = school.classes?.length ?? 0;

  return (
    <Pressable
      onPress={() => onPress?.(school)}
      accessibilityRole="button"
      accessibilityLabel={`Abrir escola ${school.name}`}
      sx={{ ':active': { opacity: 0.7 } }}
    >
      <Box
        bg="$surface"
        borderRadius="$lg"
        borderWidth={1}
        borderColor="$border"
        p="$4"
      >
        <HStack alignItems="center" justifyContent="space-between" space="md">
          <VStack flex={1} space="xs">
            <Text
              size="md"
              fontWeight="$appSemibold"
              color="$textPrimary"
              numberOfLines={1}
            >
              {school.name}
            </Text>

            <Text size="sm" color="$textSecondary" numberOfLines={2}>
              {school.address}
            </Text>

            <Box mt="$1">
              <Badge
                bg="$primaryLight"
                borderRadius="$full"
                alignSelf="flex-start"
                px="$2"
                variant="solid"
              >
                <BadgeText color="$white" textTransform="none">
                  {pluralizeClasses(classCount)}
                </BadgeText>
              </Badge>
            </Box>
          </VStack>

          <Icon as={ChevronRightIcon} size="lg" color="$textSecondary" />
        </HStack>
      </Box>
    </Pressable>
  );
}
