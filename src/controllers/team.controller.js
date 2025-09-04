import Team from "../models/team.model.js";
import User from "../models/user.model.js";
import { createLog } from "../utils/logHelper.js";

export const createTeam = async (req, res, next) => {
  try {
    const { name } = req.body;
    const exist = await Team.findOne({ name });
    if (exist) return res.status(400).json({ success: false, message: "Team name already exists" });
    const team = await Team.create({ name, users: [] });
    await createLog(req.user._id, "CREATE_TEAM", "Team", team._id, `Created team ${name}`);
    res.status(201).json({ success: true, data: team });
  } catch (err) {
    next(err);
  }
};

export const addUserToTeam = async (req, res, next) => {
  try {
    const { teamId } = req.params;
    const { userId } = req.body;
    const team = await Team.findById(teamId);
    const user = await User.findById(userId);
    if (!team || !user) return res.status(404).json({ success: false, message: "Team or user not found" });
    if (!team.users.map(String).includes(String(userId))) team.users.push(userId);
    if (!user.teams.map(String).includes(String(teamId))) user.teams.push(teamId);
    await team.save();
    await user.save();
    await createLog(req.user._id, "ADD_USER_TO_TEAM", "Team", team._id, `Added user ${user.email} to ${team.name}`);
    res.json({ success: true, data: team });
  } catch (err) {
    next(err);
  }
};

export const listTeams = async (req, res, next) => {
  try {
    const teams = await Team.find().populate("users", "name email");
    res.json({ success: true, data: teams });
  } catch (err) {
    next(err);
  }
};
