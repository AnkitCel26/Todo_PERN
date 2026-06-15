import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo_routes.js";
import errorMiddleware from "./middlewares/errorHandler.js";
import createUserTable from "./sql/createUserTable.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", todoRoutes);

app.use(errorMiddleware);
createUserTable();

export default app;