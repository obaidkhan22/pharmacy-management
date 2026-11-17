import { useAuth } from "@/contexts/AuthContext"
import { Navigate, Outlet } from "react-router-dom"

interface Props {
  allowedRoles: "ADMIN" | "PHARMACIST"
}

const RoleRoute = ({ allowedRoles }: Props) => {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  if (!allowedRoles.includes(user.role))
    return <Navigate to="/unAuthorized" replace />
  return <Outlet />
}

export default RoleRoute
