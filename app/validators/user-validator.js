const Joi = require('joi');

const userRegisterValidationSchema = Joi.object({
  username: Joi.string().trim().min(3).max(30).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().trim().min(6).max(120).required(),
  role: Joi.string().valid('user', 'admin', 'moderator').optional()
});

const userLoginValidationSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.empty": "email is required",
    "string.email": "enter valid email"
  }),

  password: Joi.string().required().messages({
    "string.empty": "password is required"
  })
});


module.exports = { userRegisterValidationSchema, userLoginValidationSchema };