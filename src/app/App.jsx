import { AdminRoutes } from "../routes"
import { AdminAuthProvider } from "../providers/AdminAuthProvider"

function App() {
  return (
    <AdminAuthProvider>
      <AdminRoutes />
    </AdminAuthProvider>
  )
}

export default App
