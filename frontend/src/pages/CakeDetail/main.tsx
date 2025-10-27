import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCakeDetail } from '@/domain/cake/hooks/useCakeDetail';
import { LoadingSpinner } from '@/core/components/LoadingSpinner';
import { Button } from '@/core/components/Button';
import { formatCurrency } from '@/core/utils/format';
import type { CakeFlavorSize } from '@/domain/cake/types';

/**
 * @page CakeDetailPage
 * @summary Detailed cake information page with flavor/size selection
 * @domain cake
 * @type detail-page
 * @category catalog
 *
 * @routing
 * - Path: /catalogo/:id
 * - Params: { id: string }
 * - Query: none
 * - Guards: none (public)
 */
export const CakeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { cake, isLoading, error } = useCakeDetail({
    cakeId: id!,
    enabled: !!id,
  });

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Erro ao carregar bolo</h2>
        <p className="text-gray-600 mb-8">{error.message}</p>
        <Button onClick={() => navigate('/catalogo')}>Voltar ao Catálogo</Button>
      </div>
    );
  }

  if (isLoading) {
    return <LoadingSpinner size="lg" />;
  }

  if (!cake) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Bolo não encontrado</h2>
        <p className="text-gray-600 mb-8">O bolo que você procura não existe ou foi removido.</p>
        <Button onClick={() => navigate('/catalogo')}>Voltar ao Catálogo</Button>
      </div>
    );
  }

  const allImages = [cake.mainImage, ...(cake.additionalImages || [])];

  const selectedFlavorSize: CakeFlavorSize | undefined = cake.flavorSizes.find(
    (fs) => fs.flavorId === selectedFlavor && fs.sizeId === selectedSize
  );

  const selectedFlavorObj = cake.flavors.find((f) => f.id === selectedFlavor);
  const selectedSizeObj = cake.sizes.find((s) => s.id === selectedSize);

  const allergens = cake.ingredients.filter((ing) => ing.isAllergen);

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Button variant="ghost" onClick={() => navigate('/catalogo')} className="mb-6">
        ← Voltar ao Catálogo
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div>
          <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
            <img
              src={allImages[currentImageIndex]}
              alt={cake.name}
              className="w-full h-full object-cover"
            />
            {allImages.length > 1 && (
              <>
                <button
                  onClick={handlePreviousImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-75 hover:bg-opacity-100 rounded-full p-2 transition-all"
                  aria-label="Imagem anterior"
                >
                  ←
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white bg-opacity-75 hover:bg-opacity-100 rounded-full p-2 transition-all"
                  aria-label="Próxima imagem"
                >
                  →
                </button>
              </>
            )}
          </div>
          {allImages.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === currentImageIndex ? 'border-primary-600' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${cake.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">{cake.name}</h1>
              <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-semibold">
                {cake.category}
              </span>
            </div>
            {cake.featured && (
              <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Destaque
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-6">{cake.description}</p>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Sabor *</label>
            <select
              value={selectedFlavor}
              onChange={(e) => setSelectedFlavor(e.target.value)}
              className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Selecione um sabor</option>
              {cake.flavors.map((flavor) => (
                <option key={flavor.id} value={flavor.id}>
                  {flavor.name}
                  {flavor.description && ` - ${flavor.description}`}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Tamanho *</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Selecione um tamanho</option>
              {cake.sizes.map((size) => (
                <option key={size.id} value={size.id}>
                  {size.name} - {size.description}
                </option>
              ))}
            </select>
          </div>

          {selectedFlavorSize && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Preço:</span>
                <span className="text-2xl font-bold text-primary-600">
                  {formatCurrency(selectedFlavorSize.price)}
                </span>
              </div>
              {selectedSizeObj && (
                <div className="text-sm text-gray-600">
                  <p>Porções: {selectedSizeObj.servings}</p>
                  <p>Tempo de produção: {selectedSizeObj.productionTime}h</p>
                </div>
              )}
              {!selectedFlavorSize.available && (
                <p className="text-red-600 text-sm mt-2">
                  Esta combinação está indisponível no momento.
                </p>
              )}
            </div>
          )}

          <Button
            fullWidth
            disabled={!selectedFlavor || !selectedSize || !selectedFlavorSize?.available}
            onClick={() => alert('Funcionalidade de pedido será implementada em breve!')}
          >
            Adicionar ao Pedido
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredientes</h2>
          <ul className="space-y-2">
            {cake.ingredients.map((ingredient) => (
              <li key={ingredient.id} className="flex items-center gap-2">
                <span className="text-gray-700">{ingredient.name}</span>
                {ingredient.isAllergen && (
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                    Alérgeno: {ingredient.allergenType}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {allergens.length > 0 && (
          <div className="bg-red-50 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-red-900 mb-4">
              ⚠️ Informações sobre Alérgenos
            </h2>
            <p className="text-red-800 mb-4">Este produto contém os seguintes alérgenos:</p>
            <ul className="space-y-2">
              {allergens.map((allergen) => (
                <li key={allergen.id} className="text-red-800">
                  <strong>{allergen.name}</strong>
                  {allergen.allergenDescription && ` - ${allergen.allergenDescription}`}
                </li>
              ))}
            </ul>
            <p className="text-red-700 text-sm mt-4">
              Atenção: Este produto pode conter traços de outros alérgenos devido ao processo de
              fabricação.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CakeDetailPage;
