const Joi = require("joi");

const registerSchema = Joi.object({
  email: Joi.string().email().max(255).required(),
  password_hasehd: Joi.string()
    .min(12)
    .max(24)
    .pattern(/[A-Z]/)
    .pattern(/[a-z]/)
    .pattern(/[0-9]/)
    .required(),
});

module.exports = { registerSchema };
