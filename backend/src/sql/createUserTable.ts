import { pool } from "../config/db.js";

const createUserTable = async () => {
  const queryText = `CREATE TABLE IF NOT EXISTS  todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()

)`;

  try {
    pool.query(queryText);
    console.log("User table created if not exists");
  } catch (err) {
    console.log("Error creating users table :", err);
  }
};

export default createUserTable;
