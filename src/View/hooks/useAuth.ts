import {useState, useEffect} from 'react'
import type {User} from '@/Domain/Entities/User'
import type {LoginRequest, RegisterRequest} from '@/Domain/Services/Interface/IAuthService'
import {authService} from '@/Infrastructure/Services/AuthService'
import {httpClient} from '@/Infrastructure/Configuration/HttpClient'


export const useAuth = () => {
  const [user, setUser] = useState<User | null>(authService.getUser())
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authService.getToken()) return
    httpClient.get('/auth/me/').then(({data}) => {
      const me = data as { managed_buildings?: { id: number }[] }
      const refreshed: User = {
        id: data.id,
        username: data.username,
        email: data.email,
        role: data.role,
        firstName: data.first_name,
        lastName: data.last_name,
        managerApprovalStatus: data.manager_approval_status,
        buildingId: me.managed_buildings?.[0]?.id,
        active_residency: data.active_residency ?? null,
      }
      localStorage.setItem('user', JSON.stringify(refreshed))
      setUser(refreshed)
    }).catch(() => {})
  }, [])

  const register = async (data: RegisterRequest) => {
    setIsLoading(true)
    setError(null)
    try {
      return await authService.register(data)
    } catch (err: any) {
      const data_ = err.response?.data
      const message =
        data_?.detail ||
        data_?.message ||
        'Registration failed. Please check your inputs.'
      setError(message)
      err.fieldErrors = data_ && typeof data_ === 'object' ? data_ : {}
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (data: LoginRequest) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await authService.login(data)
      const mappedUser: User = {
        id: response.user.id,
        username: response.user.username,
        email: response.user.email,
        role: response.user.role,
        firstName: response.user.first_name,
        lastName: response.user.last_name,
        managerApprovalStatus: response.user.manager_approval_status,
      }
      setUser(mappedUser)
      return response
    } catch (err: any) {
      const message =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        'Invalid username or password'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
  await authService.logout()
  setUser(null)
  window.location.href = '/login'
  }

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout,
    register,
  }
}