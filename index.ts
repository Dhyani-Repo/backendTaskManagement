import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import userRouter from "./backend/routes/user.route.ts"
import taskRouter from "./backend/routes/task.route.ts"
import teamRouter from "./backend/routes/team.route.ts"
let port = process.env.PORT || 3000

dotenv.config()

const app = express();


app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser())

// API routes
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);
app.use("/api/team", teamRouter);

app.listen(port, ()=> console.log("Server is running on port :",port))
