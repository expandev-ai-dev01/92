import { z } from 'zod';

/**
 * @summary
 * Common Zod validation schemas for reuse across the application
 *
 * @module utils/validation
 */

// String validations
export const zString = z.string().min(1, 'Field is required');
export const zNullableString = (maxLength?: number) => {
  let schema = z.string();
  if (maxLength) {
    schema = schema.max(maxLength);
  }
  return schema.nullable();
};

export const zName = z.string().min(1, 'Name is required').max(200, 'Name is too long');
export const zDescription = z
  .string()
  .min(1, 'Description is required')
  .max(500, 'Description is too long');
export const zNullableDescription = z.string().max(500, 'Description is too long').nullable();

// Email validation
export const zEmail = z.string().email('Invalid email format');

// Phone validation (Brazilian format)
export const zPhone = z.string().regex(/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/, 'Invalid phone format');

// Number validations
export const zPositiveNumber = z.number().positive('Must be a positive number');
export const zNonNegativeNumber = z.number().min(0, 'Must be zero or positive');
export const zFK = z.number().int().positive('Invalid ID');
export const zNullableFK = z.number().int().positive('Invalid ID').nullable();

// Boolean validations
export const zBit = z.boolean();

// Date validations
export const zDate = z.date();
export const zDateString = z.string().datetime();
export const zNullableDate = z.date().nullable();

// Price validation (positive number with 2 decimal places)
export const zPrice = z
  .number()
  .positive('Price must be positive')
  .multipleOf(0.01, 'Price must have at most 2 decimal places');

// URL validation
export const zUrl = z.string().url('Invalid URL format');
export const zNullableUrl = z.string().url('Invalid URL format').nullable();
