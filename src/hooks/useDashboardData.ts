
import { useQuery } from '@tanstack/react-query';

export const useDashboardData = () => {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => fetch('/api/quotes').then(res => res.json()),
    staleTime: 5 * 60 * 1000 // Cache 5 min
  });
};