import type { User } from '@/Domain/Entities/User'

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  access: string
  refresh: string
  user: {
    id: number
    first_name: string
    last_name: string
    email: string
    username: string
    role: 'resident' | 'service_worker' | 'manager'
  }
}

export interface IAuthService {
  login(data: LoginRequest): Promise<LoginResponse>
  logout(): Promise<void>
  getToken(): string | null
  getUser(): User | null
}