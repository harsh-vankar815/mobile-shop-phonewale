import express from 'express';
import { getProducts, getFeaturedProducts, getProduct, addReview, getBrands } from '../controllers/productController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/brands', getBrands);
router.get('/:id', getProduct);
router.post('/:id/reviews', protect, addReview);

export default router;
