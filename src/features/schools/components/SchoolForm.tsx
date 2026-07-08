import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import {
  Button,
  ButtonSpinner,
  ButtonText,
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  VStack,
} from '@gluestack-ui/themed';

import { schoolSchema, type SchoolFormData } from '../schemas';

type SchoolFormProps = {
  mode?: 'create' | 'edit';
  defaultValues?: SchoolFormData;
  isSubmitting?: boolean;
  onSubmit: (data: SchoolFormData) => void | Promise<void>;
};

const emptyValues: SchoolFormData = { name: '', address: '' };

export function SchoolForm({
  mode = 'create',
  defaultValues = emptyValues,
  isSubmitting = false,
  onSubmit,
}: SchoolFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SchoolFormData>({
    resolver: zodResolver(schoolSchema),
    defaultValues,
    mode: 'onBlur',
  });

  const submitLabel =
    mode === 'edit' ? 'Salvar alterações' : 'Cadastrar escola';

  return (
    <VStack space="lg">
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormControl isInvalid={!!errors.name} isRequired>
            <FormControlLabel>
              <FormControlLabelText>Nome da escola</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField
                placeholder="Ex.: EMEF João da Silva"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                autoCapitalize="words"
              />
            </Input>
            <FormControlError>
              <FormControlErrorText>
                {errors.name?.message}
              </FormControlErrorText>
            </FormControlError>
          </FormControl>
        )}
      />

      <Controller
        control={control}
        name="address"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormControl isInvalid={!!errors.address} isRequired>
            <FormControlLabel>
              <FormControlLabelText>Endereço</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField
                placeholder="Ex.: Rua das Flores, 123 - Centro"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            </Input>
            <FormControlError>
              <FormControlErrorText>
                {errors.address?.message}
              </FormControlErrorText>
            </FormControlError>
          </FormControl>
        )}
      />

      <Button
        onPress={handleSubmit(onSubmit)}
        isDisabled={isSubmitting}
        bg="$primary"
        borderRadius="$md"
        mt="$2"
        accessibilityRole="button"
        accessibilityLabel={submitLabel}
      >
        {isSubmitting ? <ButtonSpinner mr="$2" /> : null}
        <ButtonText>{submitLabel}</ButtonText>
      </Button>
    </VStack>
  );
}
