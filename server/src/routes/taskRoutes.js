import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import { createTask, getTasksByProject, updateTask } from "../controllers/taskController.js";

const router = express.Router();

router.post("/", auth, createTask);
router.get("/:projectId", auth, getTasksByProject);
router.put("/:id", auth, updateTask);

export default router;
