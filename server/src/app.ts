import express, { Application } from "express";
import dotenv from "dotenv";
import authRoutes from "./modules/auth/auth.routes";
import cookieParser from "cookie-parser";
import cors from "cors";
import errorMiddleware from "./middlewares/error.middleware";
import notFoundMiddleware from "./middlewares/not-found.middleware";
import categoryRoutes from "../src/modules/category/categor.routes";
dotenv.config();
const app: Application = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/category", categoryRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
