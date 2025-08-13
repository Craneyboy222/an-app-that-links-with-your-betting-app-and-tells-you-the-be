/* Validation rules */
import { body } from 'express-validator';

export const registerValidationRules = [
  body('username').isString().isLength({ min: 3 }),
  body('password').isString().isLength({ min: 6 }),
  body('email').isEmail()
];

export const loginValidationRules = [
  body('username').isString(),
  body('password').isString()
];

export const betValidationRules = [
  body('bet_details').isJSON(),
  body('status').isString()
];