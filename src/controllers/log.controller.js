import Log from "../models/log.model.js";

export const listLogs = async (req, res, next) => {
  try {
    const { actor, from, to } = req.query;
    const filter = {};
    if (actor) filter.actor = actor;
    if (from || to) filter.timestamp = {};
    if (from) filter.timestamp.$gte = new Date(from);
    if (to) filter.timestamp.$lte = new Date(to);
    const logs = await Log.find(filter).populate("actor", "name email").sort({ timestamp: -1 });
    res.json({ success: true, data: logs });
  } catch (err) {
    next(err);
  }
};
