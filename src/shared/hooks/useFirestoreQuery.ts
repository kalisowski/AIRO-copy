import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

/**
 * A custom hook that combines React Query with Firebase real-time updates
 * @param queryKey - The React Query key for caching
 * @param fetchFn - The function to fetch initial data
 * @param subscribeFn - The function to subscribe to real-time updates
 * @returns The query result with real-time updates
 */
export function useFirestoreQuery<T>(
  queryKey: string[],
  fetchFn: () => Promise<T>,
  subscribeFn: (callback: (data: T) => void) => () => void,
) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey,
    queryFn: fetchFn,
  });

  useEffect(() => {
    const unsubscribe = subscribeFn((updatedData) => {
      queryClient.setQueryData(queryKey, updatedData);
    });

    return () => {
      unsubscribe();
    };
  }, [queryClient, queryKey, subscribeFn]);

  return query;
}
