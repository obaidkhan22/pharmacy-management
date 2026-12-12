import { Request, Response } from "express";
import { prisma } from "../../config/prisma";
import { loginUser } from "./auth.service";
import { loginSchema } from "./auth.validation";


/**
 * @method POST - Login user
 * @access public
 * @description Login user
 * @endpoint /api/auth/login
 * 
 */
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
        message: "Invalid Credentials",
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

/**
 * @method GET - Get current user
 * @access protected
 * @description Get current user
 * @endpoint /api/auth/me
 */
export const getMe = async (req: Request, res: Response) => {
  try {
    const { userId } = req.user!;
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user)
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    return res.status(200).json({
      message: "Current user fetched successfully",
      user: { ...user, password: undefined },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("accessToken");
    return res.status(200).json({ message: "Successfully logged out", success: true });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", success: false });
  }
};
