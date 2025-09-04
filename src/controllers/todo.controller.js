import Todo from "../models/todo.model.js";
import Team from "../models/team.model.js";
import { createLog } from "../utils/logHelper.js";

export const createTodo = async (req, res, next) => {
  try {
    const { title, description, teamId } = req.body;
    const team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ success: false, message: "Team not found" });
    if (!team.users.map(String).includes(String(req.user._id))) return res.status(403).json({ success: false, message: "Not a member" });
    const todo = await Todo.create({ title, description, team: teamId, creator: req.user._id, editors: [req.user._id] });
    await createLog(req.user._id, "CREATE_TODO", "Todo", todo._id, `Created todo ${title}`);
    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
};

export const listTodos = async (req, res, next) => {
  try {
    const { title, creator, team, from, to } = req.query;
    const filter = {};
    if (title) filter.title = { $regex: title, $options: "i" };
    if (creator) filter.creator = creator;
    if (team) filter.team = team;
    if (from || to) filter.createdAt = {};
    if (from) filter.createdAt.$gte = new Date(from);
    if (to) filter.createdAt.$lte = new Date(to);
    const todos = await Todo.find(filter).populate("creator", "name email").sort({ createdAt: -1 });
    res.json({ success: true, data: todos });
  } catch (err) {
    next(err);
  }
};

export const getTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id).populate("creator editors", "name email");
    if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
    res.json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
};

export const updateTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
    const uid = String(req.user._id);
    if (String(todo.creator) !== uid && !todo.editors.map(String).includes(uid)) return res.status(403).json({ success: false, message: "No edit permission" });
    const { title, description, completed } = req.body;
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;
    await todo.save();
    await createLog(req.user._id, "EDIT_TODO", "Todo", todo._id, `Edited todo ${todo.title}`);
    res.json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
};

export const shareTodo = async (req, res, next) => {
  try {
    const { userIds } = req.body;
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
    if (String(todo.creator) !== String(req.user._id)) return res.status(403).json({ success: false, message: "Only creator can share" });
    const team = await Team.findById(todo.team);
    const teamMemberIds = team.users.map(String);
    for (const id of userIds) {
      if (!teamMemberIds.includes(String(id))) return res.status(400).json({ success: false, message: "All shared users must be in the team" });
      if (!todo.editors.map(String).includes(String(id))) todo.editors.push(id);
    }
    await todo.save();
    await createLog(req.user._id, "SHARE_TODO", "Todo", todo._id, `Shared todo with ${userIds.length} users`);
    res.json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
};
