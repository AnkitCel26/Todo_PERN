import { pool } from "../config/db.js";
import { Todo } from "../types/todo_types.js";

export const createTodo = async (title: string,completed:boolean=false): Promise<Todo> => {
  const result = await pool.query(
   "INSERT INTO todos (title, completed) VALUES ($1, $2) RETURNING *",
    [title, completed]
  );
  return result.rows[0];
};

export const getAllTodos = async (): Promise<Todo[]> => {
  const result = await pool.query("SELECT * FROM todos ORDER BY id ASC");
  return result.rows;
};

export const getTodoById = async (id: number): Promise<Todo> => {
  const result = await pool.query("SELECT * FROM todos WHERE id=$1", [id]);
  return result.rows[0];
};

// export const updateTodo = async (id: number, completed: boolean) => {
//   const result = await pool.query(
//     "UPDATE todos SET completed=$1 WHERE id=$2 RETURNING *",
//     [completed, id]
//   );
//   return result.rows[0];
// };
export const updateTodo = async (id: number, title?: string, completed?: boolean) => {
  const result = await pool.query(
    `UPDATE todos SET 
      title = COALESCE($1, title), 
      completed = COALESCE($2, completed) 
     WHERE id = $3 RETURNING *`,
    [title ?? null, completed ?? null, id]
  );
  return result.rows[0];
};

export const deleteTodo = async (id: number) => {
  const result = await pool.query(
    "DELETE FROM todos WHERE id=$1 RETURNING *",
    [id]
  );
  return result.rows[0];
};