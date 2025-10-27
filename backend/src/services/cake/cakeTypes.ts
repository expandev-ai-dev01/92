/**
 * @interface CakeEntity
 * @description Represents a cake entity in the system
 */
export interface CakeEntity {
  id: string;
  name: string;
  description: string;
  category: CakeCategory;
  mainImage: string;
  additionalImages: string[];
  featured: boolean;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
  isNew: boolean;
}

/**
 * @interface CakeListItem
 * @description Simplified cake information for catalog listing
 */
export interface CakeListItem {
  id: string;
  name: string;
  category: CakeCategory;
  mainImage: string;
  featured: boolean;
  isNew: boolean;
  minPrice: number;
}

/**
 * @interface CakeDetail
 * @description Complete cake information including flavors, sizes, and ingredients
 */
export interface CakeDetail extends CakeEntity {
  flavors: FlavorOption[];
  sizes: SizeOption[];
  ingredients: IngredientInfo[];
}

/**
 * @interface FlavorOption
 * @description Represents a flavor option for a cake
 */
export interface FlavorOption {
  id: string;
  name: string;
  description: string | null;
  available: boolean;
}

/**
 * @interface SizeOption
 * @description Represents a size option for a cake
 */
export interface SizeOption {
  id: string;
  name: string;
  description: string;
  available: boolean;
}

/**
 * @interface FlavorSizePrice
 * @description Price and availability for a specific flavor/size combination
 */
export interface FlavorSizePrice {
  flavorId: string;
  sizeId: string;
  price: number;
  available: boolean;
  productionTimeHours: number;
}

/**
 * @interface IngredientInfo
 * @description Ingredient information including allergen data
 */
export interface IngredientInfo {
  id: string;
  name: string;
  isAllergen: boolean;
  allergenType: AllergenType | null;
  allergenDescription: string | null;
}

/**
 * @enum CakeCategory
 * @description Available cake categories
 */
export enum CakeCategory {
  Festas = 'Festas',
  Casamentos = 'Casamentos',
  Aniversarios = 'Aniversários',
  Tematicos = 'Temáticos',
  Tradicionais = 'Tradicionais',
  Especiais = 'Especiais',
}

/**
 * @enum AllergenType
 * @description Types of allergens
 */
export enum AllergenType {
  Gluten = 'gluten',
  Lactose = 'lactose',
  Ovo = 'ovo',
  Amendoim = 'amendoim',
  FrutosDoMar = 'frutos_do_mar',
  Soja = 'soja',
  Nozes = 'nozes',
  Outros = 'outros',
}

/**
 * @interface CakeListParams
 * @description Parameters for listing cakes
 */
export interface CakeListParams {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  flavor?: string;
  sort?: 'name_asc' | 'name_desc' | 'price_asc' | 'price_desc' | 'newest' | 'popular';
  page: number;
  pageSize: number;
}

/**
 * @interface CakeListResult
 * @description Result of cake listing with pagination
 */
export interface CakeListResult {
  data: CakeListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}
