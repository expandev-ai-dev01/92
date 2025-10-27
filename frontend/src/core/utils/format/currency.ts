/**
 * @utility formatCurrency
 * @summary Formats a number as Brazilian Real currency
 * @category formatting
 *
 * @param {number} value - The numeric value to format
 * @returns {string} Formatted currency string
 *
 * @example
 * formatCurrency(1234.56) // "R$ 1.234,56"
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};
