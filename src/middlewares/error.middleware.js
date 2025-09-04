import logger from "../config/logger.js";

const errorMiddleware = (err, req, res, next) => {
  logger.error(err);
  const status = err.status || 500;
  res.status(status).json({ success: false, message: err.message || "Server Error" });
};

export default errorMiddleware;
