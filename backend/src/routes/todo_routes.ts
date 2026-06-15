import { Router } from "express";
import {
  createTodoController,
  getAllTodosController,
  getTodoByIdController,
  updateTodoController,
  deleteTodoController,
} from "../controllers/todo_controller.js";

const router = Router();

router.post("/todos", createTodoController);
router.get("/todos", getAllTodosController);
router.get("/todos/:id", getTodoByIdController);
router.put("/todos/:id", updateTodoController);
router.delete("/todos/:id", deleteTodoController);

export default router;