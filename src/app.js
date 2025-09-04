import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import teamRoutes from "./routes/team.routes.js";
import todoRoutes from "./routes/todo.routes.js";
import logRoutes from "./routes/log.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

// simple health
app.get("/", (req, res) => res.json({ ok: true, message: "Todo Manager API" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/logs", logRoutes);

// 404
app.use((req, res) => res.status(404).json({ success: false, message: "Not Found" }));

// error handler
app.use(errorMiddleware);

export default app;
