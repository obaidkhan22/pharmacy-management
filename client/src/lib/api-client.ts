import type { LoginFormValues } from "@/schemas/LoginSchema"
import axiosInstance from "./axios"
interface LoginResponse {
  success: boolean
  message: string
  user: {
    id: number
    firstName: string
    lastName: string
    email: string
    phone: string | null
    role: "ADMIN" | "PHARMACIST"
    isActive: true
  }
}
export const authApi = {
  async login(data: LoginFormValues): Promise<LoginResponse> {
    const res = await axiosInstance.post("/auth/login", data)
    return res.data
  },
}
