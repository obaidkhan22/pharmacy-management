import jwt, { SignOptions } from "jsonwebtoken";

export interface JwtPayload {
  userId: number;
  role: "ADMIN" | "PHARMACIST";
}

export const generateAccessToken = (
  payload: JwtPayload,
  expiresIn: SignOptions["expiresIn"],
) => {
  return jwt.sign(payload, process.env.JWT_SECRET || "Obaidullah Totakhail", {
    expiresIn,
  });
};
