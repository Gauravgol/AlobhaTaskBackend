import express from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js";
import { createTeam, addUserToTeam, listTeams } from "../controllers/team.controller.js";
import { validateCreateTeam, validateAddUserToTeam } from "../validators/team.validator.js";

const router = express.Router();
router.use(authenticate);
router.post("/", authorizeAdmin, validateCreateTeam, createTeam);
router.post("/:teamId/add-user", authorizeAdmin, validateAddUserToTeam, addUserToTeam);
router.get("/", listTeams);
export default router;
