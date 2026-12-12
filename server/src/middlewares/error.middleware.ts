
import { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError";

const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let error = err;

  if (!(error instanceof AppError)) {
    error = new AppError(
      "Something went wrong on the server",
      500
    );
  }

  const appError = error as AppError;

  // Development response
  if (process.env.NODE_ENV === "development") {
    res.status(appError.statusCode).json({
      success: false,
      status: appError.status,
      message: appError.message,
      stack: appError.stack,
    });

    return;
  }

  // Production response
  res.status(appError.statusCode).json({
    success: false,
    message: appError.isOperational
      ? appError.message
      : "Internal server error",
  });
};

export default errorMiddleware;
