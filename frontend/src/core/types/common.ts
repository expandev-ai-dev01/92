/**
 * @types Common Types
 * @summary Shared type definitions used across the application
 * @category common
 */

export type ID = string | number;

export interface BaseEntity {
  id: ID;
  createdAt: string;
  updatedAt: string;
}

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}
