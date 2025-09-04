import express from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js";
import { listLogs } from "../controllers/log.controller.js";

const router = express.Router();
router.use(authenticate);
router.get("/", authorizeAdmin, listLogs);
export default router;
