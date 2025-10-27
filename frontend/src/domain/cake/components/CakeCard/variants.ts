import { clsx } from 'clsx';

export interface CakeCardVariantProps {
  featured?: boolean;
  className?: string;
}

export function getCakeCardClassName(props: CakeCardVariantProps): string {
  const { featured = false, className } = props;

  return clsx(
    'bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform hover:scale-105',
    {
      'ring-2 ring-primary-500': featured,
    },
    className
  );
}
