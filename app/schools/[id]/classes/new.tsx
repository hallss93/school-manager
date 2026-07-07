import { useState } from 'react';
import { ScrollView } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Box } from '@gluestack-ui/themed';

import { ClassForm } from '@/features/classes/components';
import { useClasses } from '@/features/classes/hooks';
import type { ClassFormData } from '@/features/classes/schemas';
import { AppHeader } from '@/shared/components';
import { useAppToast } from '@/shared/hooks';

export default function NewClassScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { create } = useClasses(id);
  const { showToast } = useAppToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ClassFormData) => {
    setIsSubmitting(true);

    try {
      await create(data);
      showToast({
        title: 'Turma cadastrada',
        description: `${data.name} foi adicionada com sucesso.`,
        variant: 'success',
      });
      router.back();
    } catch (error) {
      showToast({
        title: 'Erro ao cadastrar',
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível cadastrar a turma.',
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box flex={1} bg="$background">
      <Stack.Screen options={{ title: 'Nova turma' }} />
      <AppHeader title="Nova turma" showBack />

      <ScrollView
        contentContainerStyle={{ padding: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <ClassForm
          mode="create"
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
      </ScrollView>
    </Box>
  );
}
