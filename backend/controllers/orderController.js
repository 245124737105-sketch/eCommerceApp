import { orders, generateOrderId } from '../models/data.js';

export function createOrder(req, res) {
  const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

  if (!items || !totalAmount || !shippingAddress) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newOrder = {
    id: generateOrderId(),
    userId: req.userId,
    items,
    totalAmount,
    shippingAddress,
    paymentMethod: paymentMethod || 'card',
    status: 'pending',
    createdAt: new Date()
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
}

export function getOrders(req, res) {
  const userOrders = orders.filter(o => o.userId === req.userId);
  res.json(userOrders);
}

export function getOrderById(req, res) {
  const order = orders.find(o => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  // Check if user owns the order
  if (order.userId !== req.userId && req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  res.json(order);
}

export function updateOrder(req, res) {
  const order = orders.find(o => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  // Only admin can update orders
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  Object.assign(order, req.body);
  res.json(order);
}

export function getAllOrders(req, res) {
  // Admin only
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  res.json(orders);
}
