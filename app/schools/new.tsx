import { useState } from 'react';
import { ScrollView } from 'react-native';
import { router, Stack } from 'expo-router';
import { Box } from '@gluestack-ui/themed';

import { SchoolForm } from '@/features/schools/components';
import type { SchoolFormData } from '@/features/schools/schemas';
import { useSchoolStore } from '@/features/schools/store';
import { AppHeader } from '@/shared/components';
import { useAppToast } from '@/shared/hooks';

export default function NewSchoolScreen() {
  const createSchool = useSchoolStore((state) => state.createSchool);
  const { showToast } = useAppToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: SchoolFormData) => {
    setIsSubmitting(true);

    try {
      await createSchool(data);
      showToast({
        title: 'Escola cadastrada',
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
            : 'Não foi possível cadastrar a escola.',
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box flex={1} bg="$background">
      <Stack.Screen options={{ title: 'Nova escola' }} />
      <AppHeader title="Nova escola" showBack />

      <ScrollView
        contentContainerStyle={{ padding: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <SchoolForm
          mode="create"
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
      </ScrollView>
    </Box>
  );
}
