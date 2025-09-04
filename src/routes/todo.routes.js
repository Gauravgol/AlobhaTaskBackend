import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { createTodo, listTodos, getTodo, updateTodo, shareTodo } from "../controllers/todo.controller.js";
import { validateCreateTodo, validateShareTodo } from "../validators/todo.validator.js";

const router = express.Router();
router.use(authenticate);
router.post("/", validateCreateTodo, createTodo);
router.get("/", listTodos);
router.get("/:id", getTodo);
router.put("/:id", updateTodo);
router.post("/:id/share", validateShareTodo, shareTodo);
export default router;
