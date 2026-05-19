import { Navigate, Outlet } from "react-router-dom"
import { useAdminAuthStore } from "../store/adminAuthStore"

export const AdminProtectedRoute = () => {
  const { isAuthenticated } = useAdminAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
