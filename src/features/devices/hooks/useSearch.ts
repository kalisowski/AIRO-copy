import { Hit } from 'algoliasearch';
import { DeviceType } from '../types/DeviceType';
import { useEffect, useState } from 'react';
import { algolia } from '@/app/algolia/algolia.config';

async function searchIndex(
  searchQuery: string,
  updateSearchResults: (results: Hit<DeviceType>[]) => void,
) {
  const results = await algolia.searchSingleIndex<DeviceType>({
    indexName: 'gd-airo-2024-q4',
    searchParams: { query: searchQuery },
  });
  updateSearchResults(results.hits);
}

export function useSearch(searchQuery: string) {
  const [searchResults, setSearchResults] = useState<Hit<DeviceType>[]>([]);

  useEffect(() => {
    if (!searchQuery) {
      setSearchResults([]);
      return;
    }
    const timeoutId = setTimeout(() => {
      void searchIndex(searchQuery, setSearchResults);
    }, 300);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchQuery]);

  return { searchResults };
}
