import {
  Badge,
  BadgeText,
  Box,
  HStack,
  Icon,
  Pressable,
  Text,
  TrashIcon,
  VStack,
} from '@gluestack-ui/themed';

import { getShiftColor, getShiftLabel } from '../utils';
import type { SchoolClass } from '../types';

type ClassCardProps = Readonly<{
  schoolClass: SchoolClass;
  onPress?: (schoolClass: SchoolClass) => void;
  onDelete?: (schoolClass: SchoolClass) => void;
}>;

export function ClassCard({ schoolClass, onPress, onDelete }: ClassCardProps) {
  return (
    <Pressable
      onPress={() => onPress?.(schoolClass)}
      accessibilityRole="button"
      accessibilityLabel={`Editar turma ${schoolClass.name}`}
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
              {schoolClass.name}
            </Text>

            <HStack alignItems="center" space="sm">
              <Badge
                borderRadius="$full"
                px="$2"
                variant="solid"
                sx={{ backgroundColor: getShiftColor(schoolClass.shift) }}
              >
                <BadgeText color="$white" textTransform="none">
                  {getShiftLabel(schoolClass.shift)}
                </BadgeText>
              </Badge>

              <Text size="sm" color="$textSecondary">
                {schoolClass.academicYear}
              </Text>
            </HStack>
          </VStack>

          {onDelete ? (
            <Pressable
              onPress={() => onDelete(schoolClass)}
              accessibilityRole="button"
              accessibilityLabel={`Excluir turma ${schoolClass.name}`}
              hitSlop={8}
              p="$1"
            >
              <Icon as={TrashIcon} size="md" color="$error" />
            </Pressable>
          ) : null}
        </HStack>
      </Box>
    </Pressable>
  );
}
