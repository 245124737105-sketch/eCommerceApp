import express from 'express';
import { createOrder, getOrders, getOrderById, updateOrder, getAllOrders } from '../controllers/orderController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, createOrder);
router.get('/', authMiddleware, getOrders);
router.get('/admin/all', authMiddleware, adminMiddleware, getAllOrders);
router.get('/:id', authMiddleware, getOrderById);
router.patch('/:id', authMiddleware, adminMiddleware, updateOrder);

export default router;
