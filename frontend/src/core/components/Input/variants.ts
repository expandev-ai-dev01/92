import { clsx } from 'clsx';

export interface InputVariantProps {
  error?: boolean;
  disabled?: boolean;
  className?: string;
}

export function getInputClassName(props: InputVariantProps): string {
  const { error = false, disabled = false, className } = props;

  return clsx(
    'block w-full rounded-lg border px-3 py-2 text-gray-900 placeholder-gray-400',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'transition-colors',
    {
      'border-gray-300 focus:border-primary-500 focus:ring-primary-500': !error && !disabled,
      'border-red-300 focus:border-red-500 focus:ring-red-500': error && !disabled,
      'bg-gray-100 cursor-not-allowed': disabled,
    },
    className
  );
}
