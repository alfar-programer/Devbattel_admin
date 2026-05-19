import { create } from "zustand"
import { persist } from "zustand/middleware"

export const useAdminAuthStore = create(
  persist(
    (set) => ({
      admin: null,
      token: null,
      isAuthenticated: false,

      setAuth: (admin, token) =>
        set({
          admin,
          token,
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          admin: null,
          token: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "devarena-admin-auth",
      partialize: (state) => ({ token: state.token, admin: state.admin, isAuthenticated: state.isAuthenticated }),
    }
  )
)
