import { createContext, useContext } from "react"

const AdminAuthContext = createContext(null)

export const AdminAuthProvider = ({ children }) => {
  return <AdminAuthContext.Provider value={null}>{children}</AdminAuthContext.Provider>
}

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext)
  if (context === undefined) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider")
  }
  return context
}
