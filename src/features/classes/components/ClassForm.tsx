import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import {
  Button,
  ButtonSpinner,
  ButtonText,
  ChevronDownIcon,
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
  VStack,
} from '@gluestack-ui/themed';

import {
  classSchema,
  defaultClassValues,
  type ClassFormData,
} from '../schemas';
import { getShiftLabel, shiftOptions } from '../utils';

type ClassFormProps = Readonly<{
  mode?: 'create' | 'edit';
  defaultValues?: ClassFormData;
  isSubmitting?: boolean;
  onSubmit: (data: ClassFormData) => void | Promise<void>;
}>;

export function ClassForm({
  mode = 'create',
  defaultValues = defaultClassValues,
  isSubmitting = false,
  onSubmit,
}: ClassFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ClassFormData>({
    resolver: zodResolver(classSchema),
    defaultValues,
    mode: 'onBlur',
  });

  const submitLabel = mode === 'edit' ? 'Salvar alterações' : 'Cadastrar turma';

  return (
    <VStack space="lg">
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormControl isInvalid={!!errors.name} isRequired>
            <FormControlLabel>
              <FormControlLabelText>Nome da turma</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField
                placeholder="Ex.: 5º Ano A"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                autoCapitalize="characters"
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
        name="shift"
        render={({ field: { onChange, value } }) => (
          <FormControl isInvalid={!!errors.shift} isRequired>
            <FormControlLabel>
              <FormControlLabelText>Turno</FormControlLabelText>
            </FormControlLabel>
            <Select selectedValue={value} onValueChange={onChange}>
              <SelectTrigger variant="outline" size="md">
                <SelectInput
                  placeholder="Selecione o turno"
                  value={value ? getShiftLabel(value) : ''}
                />
                <SelectIcon mr="$3" as={ChevronDownIcon} />
              </SelectTrigger>
              <SelectPortal>
                <SelectBackdrop />
                <SelectContent>
                  <SelectDragIndicatorWrapper>
                    <SelectDragIndicator />
                  </SelectDragIndicatorWrapper>
                  {shiftOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      label={option.label}
                      value={option.value}
                    />
                  ))}
                </SelectContent>
              </SelectPortal>
            </Select>
            <FormControlError>
              <FormControlErrorText>
                {errors.shift?.message}
              </FormControlErrorText>
            </FormControlError>
          </FormControl>
        )}
      />

      <Controller
        control={control}
        name="academicYear"
        render={({ field: { onChange, onBlur, value } }) => (
          <FormControl isInvalid={!!errors.academicYear} isRequired>
            <FormControlLabel>
              <FormControlLabelText>Ano letivo</FormControlLabelText>
            </FormControlLabel>
            <Input>
              <InputField
                placeholder="Ex.: 2026"
                value={Number.isFinite(value) ? String(value) : ''}
                onChangeText={(text) => {
                  const digits = text.replace(/\D/g, '');
                  onChange(digits === '' ? Number.NaN : Number(digits));
                }}
                onBlur={onBlur}
                keyboardType="number-pad"
                maxLength={4}
              />
            </Input>
            <FormControlError>
              <FormControlErrorText>
                {errors.academicYear?.message}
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
