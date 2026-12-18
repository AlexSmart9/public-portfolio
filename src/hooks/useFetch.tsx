import { useState, useEffect } from 'react';

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

const API_URL = import.meta.env.VITE_API_URL;

export function useFetch<T>(endpoint: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async() => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${API_URL}${endpoint}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`)
        }

        const result: T = await response.json();
        setData(result);

        console.log("Data fetched successfully:", result);

      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();


    return () => controller.abort();
  }, [endpoint]);

  return { data, loading, error };
}