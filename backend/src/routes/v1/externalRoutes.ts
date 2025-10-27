import { Router } from 'express';
import * as cakeController from '@/api/v1/external/cakes/controller';

const router = Router();

/**
 * @route /api/v1/external/cakes
 * @description Public cake catalog endpoints
 */
router.get('/cakes', cakeController.listHandler);
router.get('/cakes/search', cakeController.searchHandler);
router.get('/cakes/:id', cakeController.getHandler);
router.get('/cakes/:id/flavors', cakeController.flavorsHandler);
router.get('/cakes/:id/sizes', cakeController.sizesHandler);
router.get('/cakes/:id/ingredients', cakeController.ingredientsHandler);

export default router;
