import { forwardRef } from 'react';
import { getInputClassName } from './variants';
import type { InputProps } from './types';

/**
 * @component Input
 * @summary Reusable input component with validation support
 * @domain core
 * @type ui-component
 * @category form
 */
export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    label,
    error,
    helperText,
    required = false,
    disabled = false,
    fullWidth = false,
    className,
    ...inputProps
  } = props;

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        ref={ref}
        disabled={disabled}
        className={getInputClassName({ error: !!error, disabled, className })}
        {...inputProps}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && !error && <p className="mt-1 text-sm text-gray-500">{helperText}</p>}
    </div>
  );
});
