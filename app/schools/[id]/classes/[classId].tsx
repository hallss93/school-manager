import { useState } from 'react';
import { ScrollView } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Box, Divider, Icon, Pressable, VStack } from '@gluestack-ui/themed';
import { TrashIcon } from '@gluestack-ui/themed';

import { ClassForm } from '@/features/classes/components';
import { useClass, useClasses } from '@/features/classes/hooks';
import type { ClassFormData } from '@/features/classes/schemas';
import {
  AppHeader,
  ConfirmDialog,
  EmptyState,
} from '@/shared/components';
import { useAppToast } from '@/shared/hooks';

export default function EditClassScreen() {
  const { id, classId } = useLocalSearchParams<{ id: string; classId: string }>();
  const schoolClass = useClass(id, classId);
  const { update, remove } = useClasses(id);
  const { showToast } = useAppToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  if (!schoolClass) {
    return (
      <Box flex={1} bg="$background">
        <AppHeader title="Editar turma" showBack />
        <EmptyState
          title="Turma não encontrada"
          description="A turma pode ter sido removida."
          actionLabel="Voltar"
          onAction={() => router.back()}
        />
      </Box>
    );
  }

  const handleUpdate = async (data: ClassFormData) => {
    setIsSubmitting(true);

    try {
      await update(schoolClass.id, data);
      showToast({
        title: 'Turma atualizada',
        description: `${data.name} foi atualizada com sucesso.`,
        variant: 'success',
      });
    } catch (error) {
      showToast({
        title: 'Erro ao atualizar',
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível atualizar a turma.',
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      await remove(schoolClass.id);
      setIsConfirmOpen(false);
      showToast({
        title: 'Turma excluída',
        description: `${schoolClass.name} foi removida.`,
        variant: 'success',
      });
      router.back();
    } catch (error) {
      showToast({
        title: 'Erro ao excluir',
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível excluir a turma.',
        variant: 'error',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Box flex={1} bg="$background">
      <Stack.Screen options={{ title: 'Editar turma' }} />
      <AppHeader
        title="Editar turma"
        showBack
        rightAction={
          <Pressable
            onPress={() => setIsConfirmOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Excluir turma"
            hitSlop={8}
            p="$1"
          >
            <Icon as={TrashIcon} size="lg" color="$error" />
          </Pressable>
        }
      />

      <ScrollView
        contentContainerStyle={{ padding: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <VStack space="lg">
          <ClassForm
            mode="edit"
            defaultValues={{
              name: schoolClass.name,
              shift: schoolClass.shift,
              academicYear: schoolClass.academicYear,
            }}
            isSubmitting={isSubmitting}
            onSubmit={handleUpdate}
          />

          <Divider bg="$border" />
        </VStack>
      </ScrollView>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Excluir turma"
        description={`Tem certeza que deseja excluir a turma "${schoolClass.name}"?`}
        confirmLabel="Excluir"
        cancelLabel="Cancelar"
        isDestructive
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setIsConfirmOpen(false)}
      />
    </Box>
  );
}
