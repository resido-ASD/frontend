import { useState } from 'react'
import type { User } from '@/Domain/Entities/User'
import type { LoginRequest } from '@/Domain/Services/Interface/IAuthService'
import { authService } from '@/Infrastructure/Services/AuthService'

const mockUser: User = {
  id: '1',
  username: 'mobina',
  email: 'mobina@gmail.com',
  role: 'resident',
  firstName: 'Mobina',
  lastName: 'Rashidi',
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(mockUser)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = async (data: LoginRequest) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await authService.login(data)
      setUser(response.user)
      return response
    } catch (err) {
      setError('Invalid username or password')
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    window.location.href = '/'
  }

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout,
  }
}