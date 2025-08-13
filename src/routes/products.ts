import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { ProductService } from '../services/ProductService';
import { Product } from '../models/Product';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for authentication
const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
      if (err) {
        return res.sendStatus(403);
      }
      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};

// GET /api/v1/products - Retrieves all products
router.get('/', authenticateJWT, async (req: Request, res: Response) => {
  try {
    const products = await ProductService.getAllProducts();
    res.json(products);
  } catch (error) {
    logger.error('Error fetching products', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/v1/products - Adds a new product
router.post(
  '/',
  authenticateJWT,
  body('name').notEmpty().withMessage('Name is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than zero'),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, price } = req.body;

    try {
      const newProduct = await ProductService.createProduct({ name, price });
      res.status(201).json(newProduct);
    } catch (error) {
      logger.error('Error creating product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// PUT /api/v1/products/:id - Updates a product
router.put(
  '/:id',
  authenticateJWT,
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be greater than zero'),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { name, price } = req.body;

    try {
      const updatedProduct = await ProductService.updateProduct(id, { name, price });
      if (updatedProduct) {
        res.json(updatedProduct);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } catch (error) {
      logger.error('Error updating product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// DELETE /api/v1/products/:id - Deletes a product
router.delete('/:id', authenticateJWT, async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const deletionSuccess = await ProductService.deleteProduct(id);
    if (deletionSuccess) {
      res.sendStatus(204);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    logger.error('Error deleting product', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
