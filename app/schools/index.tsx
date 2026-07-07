import { useCallback } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { router } from 'expo-router';
import {
  AddIcon,
  Box,
  Icon,
  Input,
  InputField,
  InputIcon,
  InputSlot,
  Pressable,
  SearchIcon,
  Text,
} from '@gluestack-ui/themed';

import { SchoolCard } from '@/features/schools/components';
import { useSchools } from '@/features/schools/hooks';
import type { School } from '@/features/schools/types';
import { AppHeader, EmptyState, LoadingState } from '@/shared/components';
import { colors } from '@/shared/theme';

export default function SchoolsScreen() {
  const {
    schools,
    totalCount,
    isLoading,
    isRefreshing,
    error,
    searchQuery,
    setSearchQuery,
    refresh,
  } = useSchools();

  const handleOpenSchool = useCallback((school: School) => {
    router.push(`/schools/${school.id}`);
  }, []);

  const handleCreate = useCallback(() => {
    router.push('/schools/new');
  }, []);

  const renderContent = () => {
    if (isLoading && totalCount === 0) {
      return <LoadingState message="Carregando escolas..." />;
    }

    if (error && totalCount === 0) {
      return (
        <EmptyState
          title="Erro ao carregar"
          description={error}
          actionLabel="Tentar novamente"
          onAction={refresh}
        />
      );
    }

    if (totalCount === 0) {
      return (
        <EmptyState
          title="Nenhuma escola cadastrada"
          description="Comece adicionando a primeira escola pública."
          actionLabel="Cadastrar escola"
          onAction={handleCreate}
        />
      );
    }

    return (
      <FlatList
        data={schools}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SchoolCard school={item} onPress={handleOpenSchool} />
        )}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <Box pt="$8">
            <Text textAlign="center" color="$textSecondary">
              Nenhuma escola encontrada para "{searchQuery}".
            </Text>
          </Box>
        }
      />
    );
  };

  return (
    <Box flex={1} bg="$background">
      <AppHeader
        title="Escolas Públicas"
        rightAction={
          <Pressable
            onPress={handleCreate}
            accessibilityRole="button"
            accessibilityLabel="Adicionar escola"
            hitSlop={8}
            p="$1"
          >
            <Icon as={AddIcon} size="xl" color="$primary" />
          </Pressable>
        }
      />

      <Box px="$4" pt="$3">
        <Input borderRadius="$lg" bg="$surface">
          <InputSlot pl="$3">
            <InputIcon as={SearchIcon} color="$textSecondary" />
          </InputSlot>
          <InputField
            placeholder="Buscar escola..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </Input>
      </Box>

      <Box flex={1} mt="$2">
        {renderContent()}
      </Box>
    </Box>
  );
}
