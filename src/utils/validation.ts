import Joi from 'joi';

export const validateUserRegistration = (data) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(255).required(),
    password: Joi.string().min(6).required(),
    email: Joi.string().email().required()
  });
  return schema.validate(data);
};

export const validateBet = (data) => {
  const schema = Joi.object({
    user_id: Joi.number().required(),
    bet_details: Joi.object().required(),
    status: Joi.string().valid('pending', 'won', 'lost').required()
  });
  return schema.validate(data);
};
