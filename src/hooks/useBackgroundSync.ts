import { useState, useEffect, useRef } from 'react';

interface UseFetchOptions {
  interval?: number;
  onError?: (error: Error) => void;
  skipInitialFetch?: boolean;
  defaultValue?: any;
}

const DEFAULT_INTERVAL = 60000;

/**
 * Custom hook for background data syncing
 * Fetches data at regular intervals and updates state without page reload
 */
export const useBackgroundSync = <T,>(
  fetchFn: () => Promise<T>,
  options: UseFetchOptions = {}
) => {
  const {
    interval = DEFAULT_INTERVAL,
    onError,
    skipInitialFetch = false,
    defaultValue = [],
  } = options;

  const [data, setData] = useState<T>(defaultValue as T);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetch = async () => {
    try {
      setIsUpdating(true);
      const result = await fetchFn();
      // Ensure we never set null/undefined - use defaultValue instead
      setData(result ?? (defaultValue as T));
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      // Keep existing data on error, don't revert to null
      if (onError) onError(error);
    } finally {
      setIsUpdating(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    if (!skipInitialFetch) {
      setLoading(true);
      fetch().finally(() => setLoading(false));
    }
  }, []);

  // Setup background sync interval
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      fetch();
    }, interval);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [interval]);

  const refetch = async () => {
    setLoading(true);
    await fetch();
    setLoading(false);
  };

  return {
    data,
    loading,
    error,
    lastUpdated,
    isUpdating,
    refetch,
  };
};

export default useBackgroundSync;
