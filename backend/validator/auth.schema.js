const Joi = require("joi");

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password_hasehd: Joi.string().min(24).required(),
});

module.exports = { registerSchema };
