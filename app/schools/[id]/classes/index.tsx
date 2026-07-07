import { useCallback, useState } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { AddIcon, Box, Icon, Pressable } from '@gluestack-ui/themed';

import { ClassCard } from '@/features/classes/components';
import { useClasses } from '@/features/classes/hooks';
import type { SchoolClass } from '@/features/classes/types';
import { useSchool } from '@/features/schools/hooks';
import {
  AppHeader,
  ConfirmDialog,
  EmptyState,
  LoadingState,
} from '@/shared/components';
import { useAppToast } from '@/shared/hooks';
import { colors } from '@/shared/theme';

export default function ClassesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { school } = useSchool(id);
  const { classes, isLoading, isRefreshing, error, refresh, remove } =
    useClasses(id);
  const { showToast } = useAppToast();

  const [target, setTarget] = useState<SchoolClass | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCreate = useCallback(() => {
    router.push(`/schools/${id}/classes/new`);
  }, [id]);

  const handleEdit = useCallback(
    (schoolClass: SchoolClass) => {
      router.push(`/schools/${id}/classes/${schoolClass.id}`);
    },
    [id],
  );

  const handleConfirmDelete = async () => {
    if (!target) return;
    setIsDeleting(true);

    try {
      await remove(target.id);
      showToast({
        title: 'Turma excluída',
        description: `${target.name} foi removida.`,
        variant: 'success',
      });
      setTarget(null);
    } catch (err) {
      showToast({
        title: 'Erro ao excluir',
        description:
          err instanceof Error ? err.message : 'Não foi possível excluir a turma.',
        variant: 'error',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const renderContent = () => {
    if (isLoading && classes.length === 0) {
      return <LoadingState message="Carregando turmas..." />;
    }

    if (error && classes.length === 0) {
      return (
        <EmptyState
          title="Erro ao carregar"
          description={error}
          actionLabel="Tentar novamente"
          onAction={refresh}
        />
      );
    }

    if (classes.length === 0) {
      return (
        <EmptyState
          title="Nenhuma turma cadastrada"
          description="Adicione a primeira turma desta escola."
          actionLabel="Cadastrar turma"
          onAction={handleCreate}
        />
      );
    }

    return (
      <FlatList
        data={classes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ClassCard
            schoolClass={item}
            onPress={handleEdit}
            onDelete={setTarget}
          />
        )}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      />
    );
  };

  return (
    <Box flex={1} bg="$background">
      <AppHeader
        title={school ? `Turmas · ${school.name}` : 'Turmas'}
        showBack
        rightAction={
          <Pressable
            onPress={handleCreate}
            accessibilityRole="button"
            accessibilityLabel="Adicionar turma"
            hitSlop={8}
            p="$1"
          >
            <Icon as={AddIcon} size="xl" color="$primary" />
          </Pressable>
        }
      />

      <Box flex={1}>{renderContent()}</Box>

      <ConfirmDialog
        isOpen={!!target}
        title="Excluir turma"
        description={
          target
            ? `Tem certeza que deseja excluir a turma "${target.name}"?`
            : undefined
        }
        confirmLabel="Excluir"
        cancelLabel="Cancelar"
        isDestructive
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setTarget(null)}
      />
    </Box>
  );
}
