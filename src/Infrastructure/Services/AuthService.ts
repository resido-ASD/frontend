import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, IAuthService } from '@/Domain/Services/Interface/IAuthService'
import type { User } from '@/Domain/Entities/User'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'

export class AuthService implements IAuthService {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await httpClient.post<LoginResponse>('/auth/login/', data)

    const { access, refresh, user } = response.data

    localStorage.setItem('access_token', access)
    localStorage.setItem('refresh_token', refresh)

    const mappedUser: User = {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      firstName: user.first_name,
      lastName: user.last_name,
    }
    localStorage.setItem('user', JSON.stringify(mappedUser))

    return response.data
  }

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await httpClient.post<RegisterResponse>('/auth/register/', data)
    return response.data
  }

  async logout(): Promise<void> {
    const refresh = localStorage.getItem('refresh_token')

    try {
      if (refresh) {
        await httpClient.post('/auth/logout/', { refresh })
      }
    } catch {
    } finally {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      localStorage.removeItem('user')
    }
  }

  getToken(): string | null {
    return localStorage.getItem('access_token')
  }

  getUser(): User | null {
    const stored = localStorage.getItem('user')
    if (!stored) return null
    try {
      return JSON.parse(stored)
    } catch {
      return null
    }
  }
}

export const authService = new AuthService()