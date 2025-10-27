import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { successResponse, errorResponse } from '@/utils/response';
import { HTTP_STATUS } from '@/constants';
import {
  cakeList,
  cakeGet,
  cakeSearch,
  cakeFlavors,
  cakeSizes,
  cakeIngredients,
} from '@/services/cake';

/**
 * @api {get} /external/cakes List Cakes
 * @apiName ListCakes
 * @apiGroup Cakes
 * @apiVersion 1.0.0
 *
 * @apiDescription Lists all available cakes in the catalog
 *
 * @apiQuery {String} [category] Filter by category
 * @apiQuery {String} [search] Search term for name/description
 * @apiQuery {Number} [minPrice] Minimum price filter
 * @apiQuery {Number} [maxPrice] Maximum price filter
 * @apiQuery {String} [flavor] Filter by flavor
 * @apiQuery {String} [sort] Sort order (name_asc, name_desc, price_asc, price_desc, newest, popular)
 * @apiQuery {Number} [page=1] Page number
 * @apiQuery {Number} [pageSize=12] Items per page
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Array} data Array of cakes
 * @apiSuccess {Object} metadata Pagination metadata
 *
 * @apiError {String} ServerError Internal server error
 */
export async function listHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const querySchema = z.object({
      category: z.string().optional(),
      search: z.string().min(3).optional(),
      minPrice: z.coerce.number().min(0).optional(),
      maxPrice: z.coerce.number().positive().optional(),
      flavor: z.string().optional(),
      sort: z
        .enum(['name_asc', 'name_desc', 'price_asc', 'price_desc', 'newest', 'popular'])
        .optional(),
      page: z.coerce.number().int().positive().default(1),
      pageSize: z.coerce.number().int().positive().max(50).default(12),
    });

    const validated = querySchema.parse(req.query);

    const result = await cakeList(validated);

    res.json(
      successResponse(result.data, {
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
        totalPages: result.totalPages,
        hasNext: result.hasNext,
        hasPrevious: result.hasPrevious,
      })
    );
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse('Invalid query parameters', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}

/**
 * @api {get} /external/cakes/:id Get Cake Details
 * @apiName GetCake
 * @apiGroup Cakes
 * @apiVersion 1.0.0
 *
 * @apiDescription Gets detailed information about a specific cake
 *
 * @apiParam {String} id Cake identifier
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Object} data Cake details
 *
 * @apiError {String} NotFound Cake not found
 * @apiError {String} ServerError Internal server error
 */
export async function getHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const paramsSchema = z.object({
      id: z.string().uuid('Invalid cake ID format'),
    });

    const validated = paramsSchema.parse(req.params);

    const cake = await cakeGet(validated.id);

    if (!cake) {
      res.status(HTTP_STATUS.NOT_FOUND).json(errorResponse('Cake not found', 'NOT_FOUND'));
      return;
    }

    res.json(successResponse(cake));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse('Invalid cake ID', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}

/**
 * @api {get} /external/cakes/search Search Cakes
 * @apiName SearchCakes
 * @apiGroup Cakes
 * @apiVersion 1.0.0
 *
 * @apiDescription Searches cakes by name or description
 *
 * @apiQuery {String} q Search query (minimum 3 characters)
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Array} data Array of matching cakes
 *
 * @apiError {String} ValidationError Invalid search query
 * @apiError {String} ServerError Internal server error
 */
export async function searchHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const querySchema = z.object({
      q: z.string().min(3, 'Search query must be at least 3 characters'),
    });

    const validated = querySchema.parse(req.query);

    const results = await cakeSearch(validated.q);

    res.json(successResponse(results));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse('Invalid search query', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}

/**
 * @api {get} /external/cakes/:id/flavors Get Cake Flavors
 * @apiName GetCakeFlavors
 * @apiGroup Cakes
 * @apiVersion 1.0.0
 *
 * @apiDescription Gets available flavors for a specific cake
 *
 * @apiParam {String} id Cake identifier
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Array} data Array of available flavors
 *
 * @apiError {String} NotFound Cake not found
 * @apiError {String} ServerError Internal server error
 */
export async function flavorsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const paramsSchema = z.object({
      id: z.string().uuid('Invalid cake ID format'),
    });

    const validated = paramsSchema.parse(req.params);

    const flavors = await cakeFlavors(validated.id);

    res.json(successResponse(flavors));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse('Invalid cake ID', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}

/**
 * @api {get} /external/cakes/:id/sizes Get Cake Sizes
 * @apiName GetCakeSizes
 * @apiGroup Cakes
 * @apiVersion 1.0.0
 *
 * @apiDescription Gets available sizes for a specific cake
 *
 * @apiParam {String} id Cake identifier
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Array} data Array of available sizes
 *
 * @apiError {String} NotFound Cake not found
 * @apiError {String} ServerError Internal server error
 */
export async function sizesHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const paramsSchema = z.object({
      id: z.string().uuid('Invalid cake ID format'),
    });

    const validated = paramsSchema.parse(req.params);

    const sizes = await cakeSizes(validated.id);

    res.json(successResponse(sizes));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse('Invalid cake ID', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}

/**
 * @api {get} /external/cakes/:id/ingredients Get Cake Ingredients
 * @apiName GetCakeIngredients
 * @apiGroup Cakes
 * @apiVersion 1.0.0
 *
 * @apiDescription Gets ingredients and allergen information for a specific cake
 *
 * @apiParam {String} id Cake identifier
 *
 * @apiSuccess {Boolean} success Success status
 * @apiSuccess {Array} data Array of ingredients with allergen information
 *
 * @apiError {String} NotFound Cake not found
 * @apiError {String} ServerError Internal server error
 */
export async function ingredientsHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const paramsSchema = z.object({
      id: z.string().uuid('Invalid cake ID format'),
    });

    const validated = paramsSchema.parse(req.params);

    const ingredients = await cakeIngredients(validated.id);

    res.json(successResponse(ingredients));
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json(errorResponse('Invalid cake ID', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}
