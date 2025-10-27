import { publicClient } from '@/core/lib/api';
import type {
  Cake,
  CakeListParams,
  CakeListResponse,
  CakeDetail,
  CakeFlavor,
  CakeSize,
  Ingredient,
} from '../types';

/**
 * @service cakeService
 * @summary Service for cake catalog operations using REST API
 * @domain cake
 * @type rest-service
 * @apiContext external
 *
 * @description
 * All methods use publicClient which targets:
 * /api/v1/external/cakes/...
 */
export const cakeService = {
  /**
   * @endpoint GET /api/v1/external/cakes
   * @summary Fetches list of cakes with filters and pagination
   */
  async list(params?: CakeListParams): Promise<CakeListResponse> {
    const response = await publicClient.get('/cakes', { params });
    return {
      data: response.data.data,
      page: response.data.metadata.page,
      pageSize: response.data.metadata.pageSize,
      total: response.data.metadata.total,
      totalPages: response.data.metadata.totalPages,
      hasNext: response.data.metadata.hasNext,
      hasPrevious: response.data.metadata.hasPrevious,
    };
  },

  /**
   * @endpoint GET /api/v1/external/cakes/:id
   * @summary Fetches single cake by ID
   */
  async getById(id: string): Promise<CakeDetail> {
    const response = await publicClient.get(`/cakes/${id}`);
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/external/cakes/search
   * @summary Searches cakes by name or description
   */
  async search(query: string): Promise<Cake[]> {
    const response = await publicClient.get('/cakes/search', {
      params: { q: query },
    });
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/external/cakes/:id/flavors
   * @summary Fetches available flavors for a cake
   */
  async getFlavors(cakeId: string): Promise<CakeFlavor[]> {
    const response = await publicClient.get(`/cakes/${cakeId}/flavors`);
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/external/cakes/:id/sizes
   * @summary Fetches available sizes for a cake
   */
  async getSizes(cakeId: string): Promise<CakeSize[]> {
    const response = await publicClient.get(`/cakes/${cakeId}/sizes`);
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/external/cakes/:id/ingredients
   * @summary Fetches ingredients and allergen information
   */
  async getIngredients(cakeId: string): Promise<Ingredient[]> {
    const response = await publicClient.get(`/cakes/${cakeId}/ingredients`);
    return response.data.data;
  },
};
