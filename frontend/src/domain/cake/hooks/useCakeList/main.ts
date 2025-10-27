import { useQuery } from '@tanstack/react-query';
import { cakeService } from '../../services/cakeService';
import type { UseCakeListOptions, UseCakeListReturn } from './types';

/**
 * @hook useCakeList
 * @summary Hook for fetching and managing cake list with filters
 * @domain cake
 * @type domain-hook
 * @category data
 *
 * @dependencies
 * - cakeService: REST API service for cake operations
 * - @tanstack/react-query: Server state management
 *
 * @parameters
 * @param {UseCakeListOptions} options - Hook configuration
 * @param {CakeListParams} options.filters - Filter parameters
 * @param {boolean} options.enabled - Whether query is enabled
 *
 * @returns {UseCakeListReturn} Hook return object
 * @returns {CakeListResponse} returns.data - Paginated cake list
 * @returns {boolean} returns.isLoading - Loading state
 * @returns {Error} returns.error - Error state
 * @returns {Function} returns.refetch - Refetch function
 */
export const useCakeList = (options: UseCakeListOptions = {}): UseCakeListReturn => {
  const { filters = {}, enabled = true } = options;

  const queryKey = ['cakes', 'list', filters];

  const { data, isLoading, error, refetch } = useQuery({
    queryKey,
    queryFn: () => cakeService.list(filters),
    enabled,
    staleTime: 2 * 60 * 1000,
  });

  return {
    data,
    isLoading,
    error: error as Error | null,
    refetch,
  };
};
