import type { CakeListParams, CakeListResponse } from '../../types';

export interface UseCakeListOptions {
  filters?: CakeListParams;
  enabled?: boolean;
}

export interface UseCakeListReturn {
  data: CakeListResponse | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}
