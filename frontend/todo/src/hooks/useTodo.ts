import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { todoApi } from "../api/todoApi";
import type { CreateTodo, UpdateTodo } from "../types/todo";

const TODOS = ["todos"];

export function useTodos() {
  return useQuery({
    queryKey: TODOS,
    queryFn: todoApi.getAll,
  });
}

export function useCreateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTodo) => todoApi.create(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: TODOS }),
  });
}

export function useUpdateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateTodo }) =>
      todoApi.update(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: TODOS }),
  });
}

export function useDeleteTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => todoApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: TODOS }),
  });
}