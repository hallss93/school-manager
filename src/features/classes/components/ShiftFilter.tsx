import { HStack, Pressable, Text } from '@gluestack-ui/themed';

import type { ShiftFilter as ShiftFilterValue } from '../hooks';
import { shiftOptions } from '../utils';

type ShiftFilterProps = Readonly<{
  value: ShiftFilterValue;
  onChange: (value: ShiftFilterValue) => void;
}>;

type FilterChip = {
  value: ShiftFilterValue;
  label: string;
};

const chips: FilterChip[] = [
  { value: 'all', label: 'Todos' },
  ...shiftOptions.map((option) => ({
    value: option.value,
    label: option.label,
  })),
];

export function ShiftFilter({ value, onChange }: ShiftFilterProps) {
  return (
    <HStack space="sm" flexWrap="wrap">
      {chips.map((chip) => {
        const isActive = chip.value === value;

        return (
          <Pressable
            key={chip.value}
            onPress={() => onChange(chip.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`Filtrar por ${chip.label}`}
            bg={isActive ? '$primary' : '$surface'}
            borderWidth={1}
            borderColor={isActive ? '$primary' : '$border'}
            borderRadius="$full"
            px="$3"
            py="$1"
          >
            <Text
              size="sm"
              color={isActive ? '$white' : '$textSecondary'}
              fontWeight={isActive ? '$appSemibold' : '$appRegular'}
            >
              {chip.label}
            </Text>
          </Pressable>
        );
      })}
    </HStack>
  );
}
