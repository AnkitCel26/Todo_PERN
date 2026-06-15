import { Typography, List } from "@mui/material";

import { useTodos } from "../hooks/useTodo";
import TodoItem from "./TodoItems";

export default function TodoList() {
  const { data: todos, isLoading, isError } = useTodos();

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (isError) {
    return (
      <Typography color="error">
        Something went wrong
      </Typography>
    );
  }

  if (!todos || todos.length === 0) {
    return (
      <Typography>
        No tasks found
      </Typography>
    );
  }

  return (
    <List>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </List>
  );
}