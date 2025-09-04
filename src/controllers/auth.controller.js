import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import logger from "../config/logger.js";
import { createLog } from "../utils/logHelper.js";

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ email });

    if (existing) return res.status(400).json({ success: false, message: "Email already in use" });

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hash, role });

    await createLog(user._id, "CREATE_USER", "User", user._id, `User registered ${email}`);

    logger.info(`User registered: ${email}`);

    res.status(201).json({ success: true, data: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1d" });

    await createLog(user._id, "LOGIN", "User", user._id, `User logged in ${email}`);

    logger.info(`User logged in: ${email}`);

    res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });

  } catch (err) {
    next(err);
  }
};
