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
    manager_approval_status: 'pending' | 'approved' | 'rejected' | null
  }
}

export interface RegisterRequest {
  first_name: string
  last_name: string
  email: string
  username: string
  role: 'resident' | 'service_worker' | 'manager'
  password: string
  password_confirm: string
  unit_id?: number | null
}

export interface RegisterResponse {
  id: number
  first_name: string
  last_name: string
  email: string
  username: string
  role: 'resident' | 'service_worker' | 'manager'
}

export interface IAuthService {
  login(data: LoginRequest): Promise<LoginResponse>
  register(data: RegisterRequest): Promise<RegisterResponse>
  logout(): Promise<void>
  fetchCurrentUser(): Promise<User>
  getToken(): string | null
  getUser(): User | null
  getManagedBuildingId(): number | null
}