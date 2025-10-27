import type { CakeDetail } from '../../types';

export interface UseCakeDetailOptions {
  cakeId: string;
  enabled?: boolean;
}

export interface UseCakeDetailReturn {
  cake: CakeDetail | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}
