import { getCakeCardClassName } from './variants';
import { formatCurrency } from '@/core/utils/format';
import type { CakeCardProps } from './types';

/**
 * @component CakeCard
 * @summary Card component displaying cake summary information
 * @domain cake
 * @type domain-component
 * @category display
 *
 * @props
 * @param {Cake} props.cake - Cake data to display
 * @param {Function} props.onClick - Click handler
 */
export const CakeCard = (props: CakeCardProps) => {
  const { cake, onClick } = props;

  const handleClick = () => {
    onClick?.(cake.id);
  };

  return (
    <div className={getCakeCardClassName({ featured: cake.featured })} onClick={handleClick}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={cake.mainImage}
          alt={cake.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {cake.featured && (
          <div className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Destaque
          </div>
        )}
        {!cake.available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white text-lg font-semibold">Indisponível</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{cake.name}</h3>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {cake.category}
          </span>
        </div>
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{cake.description}</p>
        {cake.basePrice && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">A partir de</span>
            <span className="text-lg font-bold text-primary-600">
              {formatCurrency(cake.basePrice)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
