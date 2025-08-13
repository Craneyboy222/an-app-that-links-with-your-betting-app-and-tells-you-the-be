import Joi from 'joi';

export const validateUser = (user: { username: string; password_hash: string; email: string; }) => {
  const schema = Joi.object({
    username: Joi.string().max(255).required(),
    password_hash: Joi.string().required(),
    email: Joi.string().email().required()
  });
  const { error } = schema.validate(user);
  if (error) {
    throw new Error(`User validation error: ${error.message}`);
  }
};

export const validateBet = (bet: { user_id: number; bet_details: object; status: string; }) => {
  const schema = Joi.object({
    user_id: Joi.number().integer().required(),
    bet_details: Joi.object().required(),
    status: Joi.string().max(50).required()
  });
  const { error } = schema.validate(bet);
  if (error) {
    throw new Error(`Bet validation error: ${error.message}`);
  }
};