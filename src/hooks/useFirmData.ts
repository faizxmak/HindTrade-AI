import { useEffect, useState } from 'react';
import { useProductStore } from '@/lib/store';

export function useFirmData(slug: string | undefined) {
  const {
    fetchFirmData,
    fetchDashboardData,
    setUpRealtimeListeners,
    tearDownRealtimeListeners,
    isLoading,
    error,
    firmDetails,
  } = useProductStore();

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (slug) {
      setIsReady(false);
      fetchFirmData(slug);
      fetchDashboardData(slug).then(() => {
        setUpRealtimeListeners();
        setIsReady(true);
      });
    }

    return () => {
      tearDownRealtimeListeners();
    };
  }, [slug, fetchFirmData, fetchDashboardData, setUpRealtimeListeners, tearDownRealtimeListeners]);

  return {
    isLoading,
    error,
    isReady,
    firmDetails,
  };
}
