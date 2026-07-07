import { useCallback, useEffect, useMemo, useState } from 'react';

import { useClassStore } from '../store';
import type { CreateClassDTO, UpdateClassDTO } from '../types';

export function useClasses(schoolId: string | undefined) {
  const classesBySchool = useClassStore((state) => state.classesBySchool);
  const isLoading = useClassStore((state) => state.isLoading);
  const isMutating = useClassStore((state) => state.isMutating);
  const error = useClassStore((state) => state.error);
  const fetchClasses = useClassStore((state) => state.fetchClasses);
  const createClass = useClassStore((state) => state.createClass);
  const updateClass = useClassStore((state) => state.updateClass);
  const deleteClass = useClassStore((state) => state.deleteClass);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const classes = useMemo(
    () => (schoolId ? classesBySchool[schoolId] ?? [] : []),
    [classesBySchool, schoolId],
  );

  useEffect(() => {
    if (schoolId) {
      void fetchClasses(schoolId);
    }
  }, [schoolId, fetchClasses]);

  const refresh = useCallback(async () => {
    if (!schoolId) return;
    setIsRefreshing(true);
    await fetchClasses(schoolId);
    setIsRefreshing(false);
  }, [schoolId, fetchClasses]);

  const create = useCallback(
    (dto: CreateClassDTO) => {
      if (!schoolId) throw new Error('schoolId é obrigatório');
      return createClass(schoolId, dto);
    },
    [schoolId, createClass],
  );

  const update = useCallback(
    (id: string, dto: UpdateClassDTO) => {
      if (!schoolId) throw new Error('schoolId é obrigatório');
      return updateClass(schoolId, id, dto);
    },
    [schoolId, updateClass],
  );

  const remove = useCallback(
    (id: string) => {
      if (!schoolId) throw new Error('schoolId é obrigatório');
      return deleteClass(schoolId, id);
    },
    [schoolId, deleteClass],
  );

  return {
    classes,
    isLoading,
    isRefreshing,
    isMutating,
    error,
    refresh,
    create,
    update,
    remove,
  };
}
