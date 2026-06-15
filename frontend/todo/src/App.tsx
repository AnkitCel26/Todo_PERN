import { Container, Typography } from "@mui/material";
import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h5" sx={{fontWeight:700, mb:3}}>
        Todos
      </Typography>
      <AddTodoForm />
      <TodoList />
    </Container>
  );
}