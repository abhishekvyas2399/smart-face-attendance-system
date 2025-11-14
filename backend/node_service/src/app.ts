import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./routes/auth"
import AttendenceRouter from "./routes/attendence"
import {globalErrorHandler} from "./middlewares/error.middleware"


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// router for user registration and login
app.use("/api/auth",authRouter);

// router for user attendence
app.use("/api/attendence",AttendenceRouter);

// handle global error for not show internal error info to user
app.use(globalErrorHandler);

export default app;
