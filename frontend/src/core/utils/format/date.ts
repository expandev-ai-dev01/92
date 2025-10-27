import { format as dateFnsFormat } from 'date-fns';
import { ptBR } from 'date-fns/locale';

/**
 * @utility formatDate
 * @summary Formats a date using Brazilian Portuguese locale
 * @category formatting
 *
 * @param {Date | string} date - The date to format
 * @param {string} formatStr - The format string (date-fns format)
 * @returns {string} Formatted date string
 *
 * @example
 * formatDate(new Date(), 'dd/MM/yyyy') // "15/01/2024"
 */
export const formatDate = (date: Date | string, formatStr: string = 'dd/MM/yyyy'): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateFnsFormat(dateObj, formatStr, { locale: ptBR });
};
