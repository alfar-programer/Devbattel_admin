import { useAdminAuthStore } from "../../store/adminAuthStore"

export const AdminHeader = () => {
  const { logout } = useAdminAuthStore()

  return (
    <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm px-6 py-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Admin Panel</h2>
        <button
          onClick={logout}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Sign Out
        </button>
      </div>
    </header>
  )
}
