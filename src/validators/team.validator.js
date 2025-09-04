import Joi from "joi";

export const validateCreateTeam = (req, res, next) => {
  const schema = Joi.object({ name: Joi.string().min(2).required() });
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error.details[0].message });
  next();
};

export const validateAddUserToTeam = (req, res, next) => {
  const schema = Joi.object({ userId: Joi.string().required() });
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error.details[0].message });
  next();
};
