import { useCallback, useEffect, useMemo, useState } from 'react';

import { useDebounce } from '@/shared/hooks';

import { useSchoolStore } from '../store';

export function useSchools() {
  const schools = useSchoolStore((state) => state.schools);
  const isLoading = useSchoolStore((state) => state.isLoading);
  const error = useSchoolStore((state) => state.error);
  const fetchSchools = useSchoolStore((state) => state.fetchSchools);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 300);

  useEffect(() => {
    void fetchSchools();
  }, [fetchSchools]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await fetchSchools();
    setIsRefreshing(false);
  }, [fetchSchools]);

  const filteredSchools = useMemo(() => {
    const query = debouncedQuery.trim().toLowerCase();

    if (!query) {
      return schools;
    }

    return schools.filter(
      (school) =>
        school.name.toLowerCase().includes(query) ||
        school.address.toLowerCase().includes(query),
    );
  }, [schools, debouncedQuery]);

  return {
    schools: filteredSchools,
    totalCount: schools.length,
    isLoading,
    isRefreshing,
    error,
    searchQuery,
    setSearchQuery,
    refresh,
  };
}
