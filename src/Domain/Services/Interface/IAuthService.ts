import type { User } from '@/Domain/Entities/User'

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
}

export interface IAuthService {
  login(data: LoginRequest): Promise<LoginResponse>
  logout(): void
}