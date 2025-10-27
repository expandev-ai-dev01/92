import { v4 as uuidv4 } from 'uuid';
import {
  CakeEntity,
  CakeListItem,
  CakeDetail,
  FlavorOption,
  SizeOption,
  FlavorSizePrice,
  IngredientInfo,
  CakeCategory,
  AllergenType,
  CakeListParams,
  CakeListResult,
} from './cakeTypes';

/**
 * @summary
 * In-memory storage for cakes and related data
 *
 * @module cake/storage
 */
const cakes: CakeEntity[] = [
  {
    id: uuidv4(),
    name: 'Bolo de Chocolate Belga',
    description:
      'Delicioso bolo de chocolate belga com cobertura cremosa e recheio de brigadeiro. Perfeito para celebrações especiais.',
    category: CakeCategory.Festas,
    mainImage: '/images/cakes/chocolate-belga.jpg',
    additionalImages: [
      '/images/cakes/chocolate-belga-2.jpg',
      '/images/cakes/chocolate-belga-3.jpg',
    ],
    featured: true,
    available: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    isNew: false,
  },
  {
    id: uuidv4(),
    name: 'Bolo Red Velvet',
    description:
      'Clássico bolo red velvet com cream cheese e toque de cacau. Uma experiência única de sabor e textura.',
    category: CakeCategory.Casamentos,
    mainImage: '/images/cakes/red-velvet.jpg',
    additionalImages: ['/images/cakes/red-velvet-2.jpg'],
    featured: true,
    available: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    isNew: false,
  },
  {
    id: uuidv4(),
    name: 'Bolo de Morango',
    description:
      'Bolo leve e aerado com morangos frescos e chantilly. Ideal para aniversários e festas infantis.',
    category: CakeCategory.Aniversarios,
    mainImage: '/images/cakes/morango.jpg',
    additionalImages: [],
    featured: false,
    available: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    isNew: true,
  },
];

const flavors: FlavorOption[] = [
  {
    id: uuidv4(),
    name: 'Chocolate',
    description: 'Chocolate belga premium',
    available: true,
  },
  {
    id: uuidv4(),
    name: 'Baunilha',
    description: 'Baunilha natural de Madagascar',
    available: true,
  },
  {
    id: uuidv4(),
    name: 'Morango',
    description: 'Morangos frescos selecionados',
    available: true,
  },
  {
    id: uuidv4(),
    name: 'Red Velvet',
    description: 'Massa vermelha com cream cheese',
    available: true,
  },
];

const sizes: SizeOption[] = [
  {
    id: uuidv4(),
    name: 'Pequeno',
    description: 'Diâmetro: 15cm, Altura: 8cm, Porções: 8-10',
    available: true,
  },
  {
    id: uuidv4(),
    name: 'Médio',
    description: 'Diâmetro: 20cm, Altura: 10cm, Porções: 15-20',
    available: true,
  },
  {
    id: uuidv4(),
    name: 'Grande',
    description: 'Diâmetro: 25cm, Altura: 12cm, Porções: 25-30',
    available: true,
  },
];

const flavorSizePrices: FlavorSizePrice[] = [];

flavors.forEach((flavor) => {
  sizes.forEach((size, sizeIndex) => {
    const basePrice = 50 + sizeIndex * 30;
    flavorSizePrices.push({
      flavorId: flavor.id,
      sizeId: size.id,
      price: basePrice,
      available: true,
      productionTimeHours: 24 + sizeIndex * 12,
    });
  });
});

const ingredients: IngredientInfo[] = [
  {
    id: uuidv4(),
    name: 'Farinha de Trigo',
    isAllergen: true,
    allergenType: AllergenType.Gluten,
    allergenDescription: null,
  },
  {
    id: uuidv4(),
    name: 'Leite',
    isAllergen: true,
    allergenType: AllergenType.Lactose,
    allergenDescription: null,
  },
  {
    id: uuidv4(),
    name: 'Ovos',
    isAllergen: true,
    allergenType: AllergenType.Ovo,
    allergenDescription: null,
  },
  {
    id: uuidv4(),
    name: 'Açúcar',
    isAllergen: false,
    allergenType: null,
    allergenDescription: null,
  },
  {
    id: uuidv4(),
    name: 'Manteiga',
    isAllergen: true,
    allergenType: AllergenType.Lactose,
    allergenDescription: null,
  },
  {
    id: uuidv4(),
    name: 'Chocolate',
    isAllergen: false,
    allergenType: null,
    allergenDescription: null,
  },
];

/**
 * @summary
 * Lists cakes with filtering, sorting, and pagination
 *
 * @function cakeList
 * @module cake
 *
 * @param {CakeListParams} params - List parameters
 *
 * @returns {Promise<CakeListResult>} Paginated list of cakes
 */
export async function cakeList(params: CakeListParams): Promise<CakeListResult> {
  let filteredCakes = cakes.filter((cake) => cake.available);

  if (params.category) {
    filteredCakes = filteredCakes.filter((cake) => cake.category === params.category);
  }

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filteredCakes = filteredCakes.filter(
      (cake) =>
        cake.name.toLowerCase().includes(searchLower) ||
        cake.description.toLowerCase().includes(searchLower)
    );
  }

  if (params.minPrice !== undefined || params.maxPrice !== undefined) {
    filteredCakes = filteredCakes.filter((cake) => {
      const prices = flavorSizePrices.filter((fsp) => fsp.available).map((fsp) => fsp.price);
      const minCakePrice = Math.min(...prices);

      if (params.minPrice !== undefined && minCakePrice < params.minPrice) {
        return false;
      }
      if (params.maxPrice !== undefined && minCakePrice > params.maxPrice) {
        return false;
      }
      return true;
    });
  }

  if (params.sort) {
    switch (params.sort) {
      case 'name_asc':
        filteredCakes.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name_desc':
        filteredCakes.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price_asc':
      case 'price_desc':
        filteredCakes.sort((a, b) => {
          const pricesA = flavorSizePrices.map((fsp) => fsp.price);
          const pricesB = flavorSizePrices.map((fsp) => fsp.price);
          const minA = Math.min(...pricesA);
          const minB = Math.min(...pricesB);
          return params.sort === 'price_asc' ? minA - minB : minB - minA;
        });
        break;
      case 'newest':
        filteredCakes.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
      case 'popular':
        filteredCakes.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }
  } else {
    filteredCakes.sort((a, b) => a.category.localeCompare(b.category));
  }

  const total = filteredCakes.length;
  const totalPages = Math.ceil(total / params.pageSize);
  const offset = (params.page - 1) * params.pageSize;
  const paginatedCakes = filteredCakes.slice(offset, offset + params.pageSize);

  const listItems: CakeListItem[] = paginatedCakes.map((cake) => {
    const prices = flavorSizePrices.filter((fsp) => fsp.available).map((fsp) => fsp.price);
    const minPrice = Math.min(...prices);

    return {
      id: cake.id,
      name: cake.name,
      category: cake.category,
      mainImage: cake.mainImage,
      featured: cake.featured,
      isNew: cake.isNew,
      minPrice,
    };
  });

  return {
    data: listItems,
    total,
    page: params.page,
    pageSize: params.pageSize,
    totalPages,
    hasNext: params.page < totalPages,
    hasPrevious: params.page > 1,
  };
}

/**
 * @summary
 * Gets detailed information about a specific cake
 *
 * @function cakeGet
 * @module cake
 *
 * @param {string} id - Cake identifier
 *
 * @returns {Promise<CakeDetail | null>} Cake details or null if not found
 */
export async function cakeGet(id: string): Promise<CakeDetail | null> {
  const cake = cakes.find((c) => c.id === id && c.available);

  if (!cake) {
    return null;
  }

  return {
    ...cake,
    flavors,
    sizes,
    ingredients,
  };
}

/**
 * @summary
 * Searches cakes by name or description
 *
 * @function cakeSearch
 * @module cake
 *
 * @param {string} query - Search query
 *
 * @returns {Promise<CakeListItem[]>} Array of matching cakes
 */
export async function cakeSearch(query: string): Promise<CakeListItem[]> {
  const searchLower = query.toLowerCase();
  const matchingCakes = cakes.filter(
    (cake) =>
      cake.available &&
      (cake.name.toLowerCase().includes(searchLower) ||
        cake.description.toLowerCase().includes(searchLower))
  );

  return matchingCakes.map((cake) => {
    const prices = flavorSizePrices.filter((fsp) => fsp.available).map((fsp) => fsp.price);
    const minPrice = Math.min(...prices);

    return {
      id: cake.id,
      name: cake.name,
      category: cake.category,
      mainImage: cake.mainImage,
      featured: cake.featured,
      isNew: cake.isNew,
      minPrice,
    };
  });
}

/**
 * @summary
 * Gets available flavors for a specific cake
 *
 * @function cakeFlavors
 * @module cake
 *
 * @param {string} cakeId - Cake identifier
 *
 * @returns {Promise<FlavorOption[]>} Array of available flavors
 */
export async function cakeFlavors(cakeId: string): Promise<FlavorOption[]> {
  const cake = cakes.find((c) => c.id === cakeId && c.available);

  if (!cake) {
    return [];
  }

  return flavors.filter((f) => f.available);
}

/**
 * @summary
 * Gets available sizes for a specific cake
 *
 * @function cakeSizes
 * @module cake
 *
 * @param {string} cakeId - Cake identifier
 *
 * @returns {Promise<SizeOption[]>} Array of available sizes
 */
export async function cakeSizes(cakeId: string): Promise<SizeOption[]> {
  const cake = cakes.find((c) => c.id === cakeId && c.available);

  if (!cake) {
    return [];
  }

  return sizes.filter((s) => s.available);
}

/**
 * @summary
 * Gets ingredients and allergen information for a specific cake
 *
 * @function cakeIngredients
 * @module cake
 *
 * @param {string} cakeId - Cake identifier
 *
 * @returns {Promise<IngredientInfo[]>} Array of ingredients with allergen information
 */
export async function cakeIngredients(cakeId: string): Promise<IngredientInfo[]> {
  const cake = cakes.find((c) => c.id === cakeId && c.available);

  if (!cake) {
    return [];
  }

  return ingredients;
}

/**
 * @summary
 * Gets price for a specific flavor and size combination
 *
 * @function getFlavorSizePrice
 * @module cake
 *
 * @param {string} flavorId - Flavor identifier
 * @param {string} sizeId - Size identifier
 *
 * @returns {Promise<FlavorSizePrice | null>} Price information or null if not found
 */
export async function getFlavorSizePrice(
  flavorId: string,
  sizeId: string
): Promise<FlavorSizePrice | null> {
  const priceInfo = flavorSizePrices.find(
    (fsp) => fsp.flavorId === flavorId && fsp.sizeId === sizeId && fsp.available
  );

  return priceInfo || null;
}
