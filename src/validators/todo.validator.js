import Joi from "joi";

export const validateCreateTodo = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().min(1).required(),
    description: Joi.string().allow(""),
    teamId: Joi.string().required()
  });
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error.details[0].message });
  next();
};

export const validateShareTodo = (req, res, next) => {
  const schema = Joi.object({ userIds: Joi.array().items(Joi.string()).min(1).required() });
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error.details[0].message });
  next();
};
