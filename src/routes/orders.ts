import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { authenticateToken, authorizeUser } from '../middleware/auth';
import { OrderController } from '../controllers/orderController';
import { ErrorHandler } from '../middleware/errorHandler';
import { logger } from '../middleware/logger';

const router = express.Router();

// Order Controller
const orderController = new OrderController();

// Middleware for request validation
const validateOrder = [
  check('betId').isInt().withMessage('Bet ID must be an integer'),
  check('betDetails').isJSON().withMessage('Bet details must be a valid JSON object'),
];

// Create a new order
router.post('/', authenticateToken, authorizeUser(['user']), validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { betId, betDetails } = req.body;
    const order = await orderController.createOrder(req.user.id, betId, betDetails);
    res.status(201).json(order);
  } catch (error) {
    logger.error('Error creating order', error);
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

// Get orders for a user
router.get('/', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await orderController.getUserOrders(req.user.id);
    res.json(orders);
  } catch (error) {
    logger.error('Error retrieving orders', error);
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

// Get a specific order by ID
router.get('/:orderId', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;
    const order = await orderController.getOrderById(req.user.id, parseInt(orderId));
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logger.error('Error retrieving order', error);
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

// Update an order
router.put('/:orderId', authenticateToken, authorizeUser(['user']), validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { orderId } = req.params;
    const { betDetails } = req.body;
    const updatedOrder = await orderController.updateOrder(req.user.id, parseInt(orderId), betDetails);
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    logger.error('Error updating order', error);
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

// Delete an order
router.delete('/:orderId', authenticateToken, authorizeUser(['user']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;
    const success = await orderController.deleteOrder(req.user.id, parseInt(orderId));
    if (!success) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting order', error);
    next(new ErrorHandler(500, 'Internal Server Error'));
  }
});

export default router;
