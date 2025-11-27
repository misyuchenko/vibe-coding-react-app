import { useState, useEffect, useCallback } from 'react';
import type { AsyncState } from '@shared/types';

interface UseFetchOptions {
  autoFetch?: boolean;
}

export function useFetch<T>(
  url: string,
  options: RequestInit = {},
  fetchOptions: UseFetchOptions = { autoFetch: true }
) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    status: 'idle',
    error: null,
  });

  const fetchData = useCallback(async () => {
    setState(prev => ({ ...prev, status: 'loading', error: null }));

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setState({ data, status: 'succeeded', error: null });
      return data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      setState({ data: null, status: 'failed', error: errorMessage });
      throw error;
    }
  }, [url, options]);

  const refetch = useCallback(() => {
    return fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (fetchOptions.autoFetch) {
      fetchData();
    }
  }, [fetchData, fetchOptions.autoFetch]);

  return {
    ...state,
    refetch,
    isLoading: state.status === 'loading',
    isError: state.status === 'failed',
    isSuccess: state.status === 'succeeded',
  };
}
