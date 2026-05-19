import { Outlet } from "react-router-dom"
import { AdminSidebar } from "../components/layout/AdminSidebar"
import { AdminHeader } from "../components/layout/AdminHeader"

export const AdminLayout = () => {
  return (
    <div className="min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminHeader />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
