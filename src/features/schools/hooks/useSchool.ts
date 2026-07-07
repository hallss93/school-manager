import { useEffect, useMemo } from 'react';

import { useSchoolStore } from '../store';

export function useSchool(id: string | undefined) {
  const schools = useSchoolStore((state) => state.schools);
  const isLoading = useSchoolStore((state) => state.isLoading);
  const fetchSchools = useSchoolStore((state) => state.fetchSchools);

  useEffect(() => {
    if (schools.length === 0) {
      void fetchSchools();
    }
  }, [schools.length, fetchSchools]);

  const school = useMemo(
    () => schools.find((item) => item.id === id),
    [schools, id],
  );

  return { school, isLoading };
}
