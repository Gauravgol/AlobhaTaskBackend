import express from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js";
import { createUser, listUsers } from "../controllers/user.controller.js";

const router = express.Router();
router.use(authenticate);
router.post("/", authorizeAdmin, createUser); // admin create user
router.get("/", authorizeAdmin, listUsers);
export default router;
