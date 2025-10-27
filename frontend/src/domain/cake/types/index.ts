/**
 * @types Cake Domain Types
 * @summary Type definitions for cake catalog domain
 * @domain cake
 * @category types
 */

export interface Cake {
  id: string;
  name: string;
  description: string;
  category: CakeCategory;
  mainImage: string;
  additionalImages?: string[];
  featured: boolean;
  available: boolean;
  createdAt: string;
  updatedAt: string;
  basePrice?: number;
}

export type CakeCategory =
  | 'Festas'
  | 'Casamentos'
  | 'Aniversários'
  | 'Temáticos'
  | 'Tradicionais'
  | 'Especiais';

export interface CakeFlavor {
  id: string;
  name: string;
  description?: string;
}

export interface CakeSize {
  id: string;
  name: string;
  description: string;
  servings: number;
  productionTime: number;
}

export interface CakeFlavorSize {
  flavorId: string;
  sizeId: string;
  price: number;
  available: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  isAllergen: boolean;
  allergenType?: AllergenType;
  allergenDescription?: string;
}

export type AllergenType =
  | 'gluten'
  | 'lactose'
  | 'ovo'
  | 'amendoim'
  | 'frutos_do_mar'
  | 'soja'
  | 'nozes'
  | 'outros';

export interface CakeListParams {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  flavor?: string;
  sort?: 'name_asc' | 'name_desc' | 'price_asc' | 'price_desc' | 'newest' | 'popular';
  page?: number;
  pageSize?: number;
}

export interface CakeListResponse {
  data: Cake[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface CakeDetail extends Cake {
  flavors: CakeFlavor[];
  sizes: CakeSize[];
  flavorSizes: CakeFlavorSize[];
  ingredients: Ingredient[];
}
