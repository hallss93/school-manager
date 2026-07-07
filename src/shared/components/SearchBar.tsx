import {
  CloseIcon,
  Input,
  InputField,
  InputIcon,
  InputSlot,
  Pressable,
  SearchIcon,
} from '@gluestack-ui/themed';

type SearchBarProps = Readonly<{
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
}>;

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Buscar...',
}: SearchBarProps) {
  return (
    <Input borderRadius="$lg" bg="$surface">
      <InputSlot pl="$3">
        <InputIcon as={SearchIcon} color="$textSecondary" />
      </InputSlot>

      <InputField
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />

      {value.length > 0 ? (
        <InputSlot pr="$3">
          <Pressable
            onPress={() => onChangeText('')}
            accessibilityRole="button"
            accessibilityLabel="Limpar busca"
            hitSlop={8}
          >
            <InputIcon as={CloseIcon} color="$textSecondary" />
          </Pressable>
        </InputSlot>
      ) : null}
    </Input>
  );
}
