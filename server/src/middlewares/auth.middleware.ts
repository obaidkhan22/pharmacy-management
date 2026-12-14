import { Request, Response, NextFunction } from "express";
import jwt, { JsonWebTokenError } from "jsonwebtoken";
import { env } from "../config/env";
import { JwtPayload } from "../utils/jwt";
export const protect = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token: string = req.cookies?.accessToken;
    if (!token)
      return res
        .status(401)
        .json({ message: "Not authenticated", success: false });
    const decoded = jwt.verify(token, env.jwt.secret || "") as JwtPayload;
    const user: JwtPayload = {
      userId: decoded.userId,
      role: decoded.role,
    };
    req.user = user;
    return next();
  } catch (error) {
    if (error instanceof JsonWebTokenError)
      return res
        .status(401)
        .json({ message: "Not Authenticated", success: false });
  }
  return res
    .status(500)
    .json({ message: "Internal server error", success: false });
};

export const adminOnly = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token: string = req.cookies?.accessToken;
    if (!token)
      return res
        .status(401)
        .json({ message: "Not authenticated", success: false });
    const decoded = jwt.verify(token, env.jwt.secret || "") as JwtPayload;
    if (typeof decoded === "string")
      return res
        .status(401)
        .json({ message: "Invalid or expired token.", success: false });
    if (decoded.role !== "ADMIN")
      return res
        .status(403)
        .json({
          message:
            "Forbidden. You don't have the premission to perform this action.",
          success: false,
        });
    const user: JwtPayload = {
      userId: decoded.userId,
      role: decoded.role,
    };
    req.user = user;
    return next();
  } catch (error) {
    if (error instanceof JsonWebTokenError)
      return res
        .status(401)
        .json({ message: "Not Authenticated", success: false });
  }
  return res
    .status(500)
    .json({ message: "Internal server error", success: false });
};
