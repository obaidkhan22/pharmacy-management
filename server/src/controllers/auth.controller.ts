import { Request, Response } from "express";
import { loginSchema } from "../validations/auth.validation";
import { loginUser } from "../services/auth.service";

export const login = async (req: Request, res: Response) => {
  try {
    const result = loginSchema.safeParse(req.body);
    if (!result.success)
      return res.status(400).json({
        success: false,
        message: "Invalid login data",
        error: result.error.flatten().fieldErrors,
      });

    const { accessToken, rememberMe, user } = await loginUser(result.data);
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000,
    });
    return res
      .status(200)
      .json({ success: true, message: "Successfully login", user });
  } catch (error) {
    console.log(error);
    if (error instanceof Error && error.message === "Invalid Credentials") {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (error instanceof Error && error.message === "Account Disabled") {
      return res.status(403).json({
        success: false,
        message: "Your account has been disabled",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
