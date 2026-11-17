import { createBrowserRouter, Navigate } from "react-router-dom"

import ProtectedRoute from "./ProtectedRoute"
import RoleRoute from "./RoleRoute"

import Login from "@/pages/Login"
import AdminDashboard from "@/pages/AdminDashboard"

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Navigate to="/dashboard" replace />,
      },

      {
        element: <RoleRoute allowedRoles={"ADMIN"} />,
        children: [
          {
            path: "/admin",
            element: <AdminDashboard />,
          },
        ],
      },
    ],
  },
])
