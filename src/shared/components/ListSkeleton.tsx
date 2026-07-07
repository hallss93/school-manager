import { useMemo } from 'react';
import { Box, HStack, VStack } from '@gluestack-ui/themed';

import { Skeleton } from './Skeleton';

type ListSkeletonProps = Readonly<{
  count?: number;
  columns?: number;
}>;

function SkeletonCard() {
  return (
    <Box
      flex={1}
      bg="$surface"
      borderRadius="$lg"
      borderWidth={1}
      borderColor="$border"
      p="$4"
    >
      <VStack space="sm">
        <Skeleton width="70%" height={18} />
        <Skeleton width="90%" height={14} />
        <Box mt="$1">
          <Skeleton width={80} height={20} borderRadius={999} />
        </Box>
      </VStack>
    </Box>
  );
}

export function ListSkeleton({ count = 6, columns = 1 }: ListSkeletonProps) {
  const safeColumns = Math.max(1, columns);
  const rows = Math.ceil(count / safeColumns);

  const grid = useMemo(
    () =>
      Array.from({ length: rows }, (_, rowIndex) => ({
        key: `skeleton-row-${rowIndex}`,
        cells: Array.from({ length: safeColumns }, (__, colIndex) => ({
          key: `skeleton-${rowIndex}-${colIndex}`,
        })),
      })),
    [rows, safeColumns],
  );

  return (
    <VStack space="md" p="$4">
      {grid.map((row) => (
        <HStack key={row.key} space="md">
          {row.cells.map((cell) => (
            <SkeletonCard key={cell.key} />
          ))}
        </HStack>
      ))}
    </VStack>
  );
}
