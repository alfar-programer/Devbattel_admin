import { Button, Input } from "@devarena/ui"
import { useAdminAuthStore } from "../../store/adminAuthStore"

export const AdminLoginPage = () => {
  const { setAuth } = useAdminAuthStore()

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuth({ role: "ADMIN" }, "demo-admin-token")
    window.location.href = "/admin/dashboard"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="w-full max-w-md px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-admin-500 to-admin-700 bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <p className="text-gray-400 mt-2">DevArena Management</p>
        </div>

        <form onSubmit={handleLogin} className="admin-card p-8 space-y-4">
          <Input label="Email" type="email" placeholder="admin@devarena.io" />
          <Input label="Password" type="password" placeholder="Enter password" />
          <Button variant="primary" size="lg" className="w-full" type="submit">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  )
}
