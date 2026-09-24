import express, { Application } from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import cookieParser from "cookie-parser";
dotenv.config();
const app: Application = express();

app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRoutes);

export default app;
