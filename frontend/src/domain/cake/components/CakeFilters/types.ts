import type { CakeListParams } from '../../types';

export interface CakeFiltersProps {
  filters: CakeListParams;
  onFiltersChange: (filters: CakeListParams) => void;
  onClearFilters: () => void;
}
