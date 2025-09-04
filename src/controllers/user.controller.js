import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { createLog } from "../utils/logHelper.js";

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ success: false, message: "Email already in use" });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, role });
    await createLog(req.user._id, "CREATE_USER", "User", user._id, `Admin created user ${email}`);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
};
