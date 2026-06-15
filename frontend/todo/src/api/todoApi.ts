import axios from "axios";
import type { Todo, CreateTodo, UpdateTodo } from "../types/todo";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:5000/api",
});

export const todoApi = {
  getAll: async (): Promise<Todo[]> => {
    const { data } = await api.get("/todos");
    return data;
  },

  create: async (payload: CreateTodo): Promise<Todo> => {
    const { data } = await api.post("/todos", payload);
    return data;
  },

  update: async (id: number, payload: UpdateTodo): Promise<Todo> => {
    const { data } = await api.put(`/todos/${id}`, payload);
    return data;
  },

  remove: async (id: number): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },
};