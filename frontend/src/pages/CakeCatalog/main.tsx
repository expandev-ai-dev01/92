import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCakeList } from '@/domain/cake/hooks/useCakeList';
import { CakeCard } from '@/domain/cake/components/CakeCard';
import { CakeFilters } from '@/domain/cake/components/CakeFilters';
import { LoadingSpinner } from '@/core/components/LoadingSpinner';
import { Button } from '@/core/components/Button';
import type { CakeListParams } from '@/domain/cake/types';

/**
 * @page CakeCatalogPage
 * @summary Cake catalog page with filtering and pagination
 * @domain cake
 * @type list-page
 * @category catalog
 *
 * @routing
 * - Path: /catalogo
 * - Params: none
 * - Query: category, search, minPrice, maxPrice, sort, page
 * - Guards: none (public)
 *
 * @layout
 * - Layout: RootLayout
 * - Sections: Filters, Grid, Pagination
 *
 * @data
 * - Sources: Cake API
 * - Loading: Skeleton loading states
 * - Caching: 2 minutes stale time
 */
export const CakeCatalogPage = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<CakeListParams>({
    page: 1,
    pageSize: 12,
  });

  const { data, isLoading, error } = useCakeList({ filters });

  const handleFiltersChange = (newFilters: CakeListParams) => {
    setFilters({ ...newFilters, page: 1 });
  };

  const handleClearFilters = () => {
    setFilters({ page: 1, pageSize: 12 });
  };

  const handleCakeClick = (cakeId: string) => {
    navigate(`/catalogo/${cakeId}`);
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Erro ao carregar catálogo</h2>
        <p className="text-gray-600 mb-8">{error.message}</p>
        <Button onClick={() => window.location.reload()}>Tentar Novamente</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold text-gray-900 mb-2">Catálogo de Bolos</h1>
        <p className="text-gray-600">Explore nossa variedade de bolos artesanais</p>
      </div>

      <CakeFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClearFilters={handleClearFilters}
      />

      {isLoading ? (
        <LoadingSpinner size="lg" />
      ) : data && data.data.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {data.data.map((cake) => (
              <CakeCard key={cake.id} cake={cake} onClick={handleCakeClick} />
            ))}
          </div>

          {data.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="secondary"
                disabled={!data.hasPrevious}
                onClick={() => handlePageChange(data.page - 1)}
              >
                Anterior
              </Button>
              <span className="text-gray-600">
                Página {data.page} de {data.totalPages}
              </span>
              <Button
                variant="secondary"
                disabled={!data.hasNext}
                onClick={() => handlePageChange(data.page + 1)}
              >
                Próxima
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">
            Nenhum bolo encontrado com os filtros aplicados.
          </p>
          <Button onClick={handleClearFilters}>Limpar Filtros</Button>
        </div>
      )}
    </div>
  );
};

export default CakeCatalogPage;
