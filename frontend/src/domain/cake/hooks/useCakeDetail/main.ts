import { useQuery } from '@tanstack/react-query';
import { cakeService } from '../../services/cakeService';
import type { UseCakeDetailOptions, UseCakeDetailReturn } from './types';

/**
 * @hook useCakeDetail
 * @summary Hook for fetching detailed cake information
 * @domain cake
 * @type domain-hook
 * @category data
 *
 * @dependencies
 * - cakeService: REST API service for cake operations
 * - @tanstack/react-query: Server state management
 *
 * @parameters
 * @param {UseCakeDetailOptions} options - Hook configuration
 * @param {string} options.cakeId - Cake identifier
 * @param {boolean} options.enabled - Whether query is enabled
 *
 * @returns {UseCakeDetailReturn} Hook return object
 * @returns {CakeDetail} returns.cake - Detailed cake information
 * @returns {boolean} returns.isLoading - Loading state
 * @returns {Error} returns.error - Error state
 * @returns {Function} returns.refetch - Refetch function
 */
export const useCakeDetail = (options: UseCakeDetailOptions): UseCakeDetailReturn => {
  const { cakeId, enabled = true } = options;

  const queryKey = ['cakes', 'detail', cakeId];

  const { data, isLoading, error, refetch } = useQuery({
    queryKey,
    queryFn: () => cakeService.getById(cakeId),
    enabled: enabled && !!cakeId,
    staleTime: 5 * 60 * 1000,
  });

  return {
    cake: data,
    isLoading,
    error: error as Error | null,
    refetch,
  };
};
