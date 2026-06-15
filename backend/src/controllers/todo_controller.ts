import { Request, Response } from "express";
import {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} from "../services/todo_service.js";

export const createTodoController = async (req: Request, res: Response) => {
  const { title, completed } = req.body;
  if (!title) {
    return res.status(400).json({ message: "title is required" });
  }

  const todo = await createTodo(title, completed ?? false);
  res.status(201).json({message:"Todo created successfully",todo});
};

export const getAllTodosController = async (_req: Request, res: Response) => {
  const todos = await getAllTodos();
  res.json(todos);
};

export const getTodoByIdController = async (req: Request, res: Response) => {
  const todo = await getTodoById(Number(req.params.id));
  res.json(todo);
};

export const updateTodoController = async (req: Request, res: Response) => {
  const { title, completed } = req.body;
  const todo = await updateTodo(Number(req.params.id), title, completed);
  res.json({ message: "Todo updated successfully", todo });
};

export const deleteTodoController = async (req: Request, res: Response) => {
  const todo = await deleteTodo(Number(req.params.id));
  res.json({message:"Todo deleted successfully",todo});
};
