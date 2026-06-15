import { useState } from "react";
import { Box, Button, TextField } from "@mui/material";
import { useCreateTodo } from "../hooks/useTodo";

export default function AddTodoForm() {
  const [title, setTitle] = useState("");
  const { mutate, isPending } = useCreateTodo();

  const handleAdd = () => {
    if (!title.trim()) return;
    mutate({ title }, { onSuccess: () => setTitle("") });
  };

  return (
    <Box sx={{display:"flex" ,gap:1, mb:3}}>
      <TextField
        fullWidth
        size="small"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <Button
        variant="contained"
        onClick={handleAdd}
        disabled={isPending || !title.trim()}
      >
        Add
      </Button>
    </Box>
  );
}