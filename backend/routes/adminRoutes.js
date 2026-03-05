import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import {
  getDashboard,
  createProduct, updateProduct, deleteProduct,
  getAllOrders, updateOrderStatus,
  getAllUsers, deleteUser,
  getContacts, updateContactStatus,
} from '../controllers/adminController.js';

const router = express.Router();

// All admin routes are protected
router.use(protect, adminOnly);

// Dashboard
router.get('/dashboard', getDashboard);

// Product management
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Order management
router.get('/orders', getAllOrders);
router.put('/orders/:id', updateOrderStatus);

// User management
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

// Contact management
router.get('/contacts', getContacts);
router.put('/contacts/:id', updateContactStatus);

export default router;
