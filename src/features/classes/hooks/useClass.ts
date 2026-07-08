import { useMemo } from 'react';

import { useClassStore } from '../store';

export function useClass(
  schoolId: string | undefined,
  classId: string | undefined,
) {
  const classesBySchool = useClassStore((state) => state.classesBySchool);

  return useMemo(() => {
    if (!schoolId || !classId) return undefined;
    return (classesBySchool[schoolId] ?? []).find(
      (item) => item.id === classId,
    );
  }, [classesBySchool, schoolId, classId]);
}
