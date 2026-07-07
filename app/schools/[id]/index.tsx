import { useState } from 'react';
import { ScrollView } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  Icon,
  Pressable,
  Text,
  TrashIcon,
  VStack,
} from '@gluestack-ui/themed';

import { SchoolForm } from '@/features/schools/components';
import { useSchool } from '@/features/schools/hooks';
import type { SchoolFormData } from '@/features/schools/schemas';
import { useSchoolStore } from '@/features/schools/store';
import {
  AppHeader,
  ConfirmDialog,
  EmptyState,
  LoadingState,
} from '@/shared/components';
import { useAppToast } from '@/shared/hooks';

export default function SchoolDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { school, isLoading } = useSchool(id);
  const updateSchool = useSchoolStore((state) => state.updateSchool);
  const deleteSchool = useSchoolStore((state) => state.deleteSchool);
  const { showToast } = useAppToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  if (isLoading && !school) {
    return (
      <Box flex={1} bg="$background">
        <AppHeader title="Editar escola" showBack />
        <LoadingState message="Carregando escola..." />
      </Box>
    );
  }

  if (!school) {
    return (
      <Box flex={1} bg="$background">
        <AppHeader title="Editar escola" showBack />
        <EmptyState
          title="Escola não encontrada"
          description="A escola pode ter sido removida."
          actionLabel="Voltar"
          onAction={() => router.back()}
        />
      </Box>
    );
  }

  const handleUpdate = async (data: SchoolFormData) => {
    setIsSubmitting(true);

    try {
      await updateSchool(school.id, data);
      showToast({
        title: 'Escola atualizada',
        description: `${data.name} foi atualizada com sucesso.`,
        variant: 'success',
      });
    } catch (error) {
      showToast({
        title: 'Erro ao atualizar',
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível atualizar a escola.',
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      await deleteSchool(school.id);
      setIsConfirmOpen(false);
      showToast({
        title: 'Escola excluída',
        description: `${school.name} foi removida.`,
        variant: 'success',
      });
      router.back();
    } catch (error) {
      showToast({
        title: 'Erro ao excluir',
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível excluir a escola.',
        variant: 'error',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Box flex={1} bg="$background">
      <Stack.Screen options={{ title: 'Editar escola' }} />
      <AppHeader
        title="Editar escola"
        showBack
        rightAction={
          <Pressable
            onPress={() => setIsConfirmOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Excluir escola"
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
          <SchoolForm
            mode="edit"
            defaultValues={{ name: school.name, address: school.address }}
            isSubmitting={isSubmitting}
            onSubmit={handleUpdate}
          />

          <Divider bg="$border" />

          <Button
            variant="outline"
            action="primary"
            borderColor="$primary"
            onPress={() => router.push(`/schools/${school.id}/classes`)}
            accessibilityLabel="Ver turmas da escola"
          >
            <HStack alignItems="center" space="sm">
              <ButtonText color="$primary">
                Ver turmas ({school.classes?.length ?? 0})
              </ButtonText>
            </HStack>
          </Button>

          <Text size="xs" color="$textSecondary" textAlign="center">
            Toque no ícone de lixeira no topo para excluir esta escola.
          </Text>
        </VStack>
      </ScrollView>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Excluir escola"
        description={`Tem certeza que deseja excluir "${school.name}"? Todas as turmas associadas também serão removidas.`}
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
