import axios from "axios"

const adminApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api/admin",
  headers: {
    "Content-Type": "application/json",
  },
})

adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("devarena-admin-auth")
  if (token) {
    const parsed = JSON.parse(token)
    if (parsed.state?.token) {
      config.headers.Authorization = `Bearer ${parsed.state.token}`
    }
  }
  return config
})

adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem("devarena-admin-auth")
      window.location.href = "/admin/login"
    }
    return Promise.reject(error)
  }
)

export default adminApi
