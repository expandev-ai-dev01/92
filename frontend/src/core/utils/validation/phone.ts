/**
 * @utility isValidPhone
 * @summary Validates Brazilian phone number format
 * @category validation
 *
 * @param {string} phone - The phone number to validate
 * @returns {boolean} True if phone is valid
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/;
  return phoneRegex.test(phone);
};
