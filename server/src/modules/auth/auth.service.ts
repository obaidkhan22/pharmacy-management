import { prisma } from "../../config/prisma";
import { Login } from "../../types/auth.types";
import { generateAccessToken } from "../../utils/jwt";
import bcrypt from "bcrypt";

export const loginUser = async (userData: Login) => {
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


export const getCurrentUser = async(userId:number)=>{

  const currentUser  = await prisma.user.findUnique({
    where:{id:userId}
  })

  if(!currentUser) throw new Error("User not found")
  
  return currentUser
}