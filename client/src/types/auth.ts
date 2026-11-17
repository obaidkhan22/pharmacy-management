export type Role = "ADMIN" | "PHARMACIST"

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string | null
  role: Role
  isActive: boolean
  createdAt: string
  updatedAt: string
}
