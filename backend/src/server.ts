import app from "./app.js";
// import { env } from "./config/env";
import dotenv from "dotenv"
dotenv.config()

const PORT = process.env.PORT;

app.get("/",(req,res)=>{
  res.send("Hello Express")
})
app.listen(PORT, (err) => {
    if (err) throw err;
  console.log(`Server running on port ${PORT}`);
});