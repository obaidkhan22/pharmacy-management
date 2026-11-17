import { prisma } from "../config/prisma";
import { generateAccessToken } from "../utils/jwt";
import { LoginInput } from "../validations/auth.validation";
import bcrypt from "bcrypt";

export const loginUser = async (userData: LoginInput) => {
  const { email, password, rememberMe } = userData;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) throw new Error("Invalid Credentials");
  if (!user.isActive) throw new Error("Account Disabled");

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) throw new Error("Invalid Credentials");

  const tokenExpiration = rememberMe ? "30d" : "1d";

  const accessToken = generateAccessToken(
    { userId: user.id, role: user.role },
    tokenExpiration,
  );

  return {
    accessToken,
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isActive: user.isActive,
    },
    rememberMe,
  };
};
