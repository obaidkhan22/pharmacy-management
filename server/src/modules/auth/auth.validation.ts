import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(5, "Email is required")
    .email("Please enter a valid email address"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(22, "Password must be maximum of 18 characters"),

  rememberMe: z.boolean().default(false),
});

export type LoginInput = z.infer<typeof loginSchema>;
