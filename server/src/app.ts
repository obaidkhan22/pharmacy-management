import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();
const app: Application = express();

// basic route
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

export default app;
