import { useState } from "react";
import {
  Box,
  Checkbox,
  IconButton,
  InputBase,
  ListItem,
  Typography,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useDeleteTodo, useUpdateTodo } from "../hooks/useTodo";
import type { Todo } from "../types/todo";

export default function TodoItem({ todo }: { todo: Todo }) {
  const { mutate: update } = useUpdateTodo();
  const { mutate: remove } = useDeleteTodo();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const handleSave = () => {
    if (!title.trim()) return;
    update({ id: todo.id, payload: { title: title.trim() } }, { onSuccess: () => setEditing(false) });
  };

  const handleCancel = () => {
    setTitle(todo.title);
    setEditing(false);
  };

  return (
    <ListItem disableGutters sx={{ px: 2, py: 0.5, bgcolor: "white", borderRadius: 2, mb: 1, boxShadow: 1 }}>
      <Checkbox
        size="small"
        checked={todo.completed}
        onChange={() => update({ id: todo.id, payload: { completed: !todo.completed } })}
      />

      <Box sx={{flex:1}}>
        {editing ? (
          <InputBase
            fullWidth
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
            sx={{ fontSize: "1rem" }}
          />
        ) : (
          <Typography sx={{ textDecoration: todo.completed ? "line-through" : "none" }}>
            {todo.title}
          </Typography>
        )}
      </Box>

      <Box sx={{display:"flex", gap:0.5, ml:1}}>
        {editing ? (
          <>
            <IconButton
              size="small"
              color="primary"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleSave}
            >
              <CheckIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleCancel}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </>
        ) : (
          <>
            <IconButton size="small" onClick={() => setEditing(true)}>
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" color="error" onClick={() => remove(todo.id)}>
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </>
        )}
      </Box>
    </ListItem>
  );
}