import Log from "../models/log.model.js";
import logger from "../config/logger.js";

export const createLog = async (actorId, action, entityType, entityId, description = "") => {
  try {
    const log = await Log.create({ actor: actorId, action, entityType, entityId, description });
    logger.info(`LOG: ${action} ${entityType}:${entityId} by ${actorId}`);
    return log;
  } catch (err) {
    logger.error("Failed to write audit log", err);
  }
};
