import { Input } from '@/core/components/Input';
import { Button } from '@/core/components/Button';
import type { CakeFiltersProps } from './types';
import type { CakeCategory } from '../../types';

/**
 * @component CakeFilters
 * @summary Filter controls for cake catalog
 * @domain cake
 * @type domain-component
 * @category form
 *
 * @props
 * @param {CakeListParams} props.filters - Current filter values
 * @param {Function} props.onFiltersChange - Filter change handler
 * @param {Function} props.onClearFilters - Clear filters handler
 */
export const CakeFilters = (props: CakeFiltersProps) => {
  const { filters, onFiltersChange, onClearFilters } = props;

  const categories: CakeCategory[] = [
    'Festas',
    'Casamentos',
    'Aniversários',
    'Temáticos',
    'Tradicionais',
    'Especiais',
  ];

  const sortOptions = [
    { value: 'name_asc', label: 'Nome (A-Z)' },
    { value: 'name_desc', label: 'Nome (Z-A)' },
    { value: 'price_asc', label: 'Menor Preço' },
    { value: 'price_desc', label: 'Maior Preço' },
    { value: 'newest', label: 'Mais Recentes' },
    { value: 'popular', label: 'Mais Populares' },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length === 0 || value.length >= 3) {
      onFiltersChange({ ...filters, search: value || undefined });
    }
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, category: e.target.value || undefined });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({
      ...filters,
      sort: (e.target.value as any) || undefined,
    });
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ? parseFloat(e.target.value) : undefined;
    onFiltersChange({ ...filters, minPrice: value });
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value ? parseFloat(e.target.value) : undefined;
    onFiltersChange({ ...filters, maxPrice: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Filtros</h2>
        <Button variant="ghost" size="sm" onClick={onClearFilters}>
          Limpar Filtros
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="text"
          placeholder="Buscar bolos..."
          value={filters.search || ''}
          onChange={handleSearchChange}
          label="Busca"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
          <select
            value={filters.category || ''}
            onChange={handleCategoryChange}
            className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Todas</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ordenar por</label>
          <select
            value={filters.sort || ''}
            onChange={handleSortChange}
            className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Padrão</option>
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={handleMinPriceChange}
            label="Preço Mínimo"
            min={0}
            step={10}
          />
          <Input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={handleMaxPriceChange}
            label="Preço Máximo"
            min={0}
            step={10}
          />
        </div>
      </div>
    </div>
  );
};
