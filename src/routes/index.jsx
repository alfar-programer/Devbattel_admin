import { Routes, Route } from "react-router-dom"
import { AdminLayout } from "../layouts/AdminLayout"
import { AdminProtectedRoute } from "../providers/AdminProtectedRoute"
import { AdminLoginPage } from "../pages/login/AdminLoginPage"
import { AdminDashboardPage } from "../pages/dashboard/AdminDashboardPage"
import { AdminProblemsPage } from "../pages/problems/AdminProblemsPage"
import { AdminUsersPage } from "../pages/users/AdminUsersPage"
import { AdminBattlesPage } from "../pages/battles/AdminBattlesPage"
import DisputesListPage from "../pages/disputes/DisputesListPage"
import DisputeDetailPage from "../pages/disputes/DisputeDetailPage"

export const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<AdminLoginPage />} />

      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<AdminDashboardPage />} />
          <Route path="/dashboard" element={<AdminDashboardPage />} />
          <Route path="/problems" element={<AdminProblemsPage />} />
          <Route path="/users" element={<AdminUsersPage />} />
          <Route path="/battles" element={<AdminBattlesPage />} />
          <Route path="/disputes" element={<DisputesListPage />} />
          <Route path="/disputes/:id" element={<DisputeDetailPage />} />
        </Route>
      </Route>

      <Route path="*" element={<AdminNotFound />} />
    </Routes>
  )
}

const AdminNotFound = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-admin-500 mb-4">404</h1>
      <p className="text-gray-400 text-lg">Admin page not found</p>
    </div>
  </div>
)
