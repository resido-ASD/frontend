import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    IAuthService,
} from '@/Domain/Services/Interface/IAuthService'

import type { User } from '@/Domain/Entities/User'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'

export class AuthService implements IAuthService {
    async fetchCurrentUser(): Promise<User> {
        const response = await httpClient.get('/auth/me/')
        const data = response.data

        const mappedUser: User = {
            id: data.id,
            username: data.username,
            email: data.email,
            role: data.role,
            firstName: data.first_name,
            lastName: data.last_name,
            managerApprovalStatus: data.manager_approval_status,
            managed_buildings: data.managed_buildings ?? [],
            active_residency: data.active_residency ?? null,
        }

        localStorage.setItem('user', JSON.stringify(mappedUser))

        return mappedUser
    }

    async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await httpClient.post<LoginResponse>(
            '/auth/login/',
            data
        )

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
            managerApprovalStatus: user.manager_approval_status
        }

        localStorage.setItem('user', JSON.stringify(mappedUser))

        try {
            await this.fetchCurrentUser()
        } catch (error) {
            localStorage.removeItem('access_token')
            localStorage.removeItem('refresh_token')
            localStorage.removeItem('user')

            throw error
        }

        return response.data
    }

    async register(
        data: RegisterRequest
    ): Promise<RegisterResponse> {
        const response = await httpClient.post<RegisterResponse>(
            '/auth/register/',
            data
        )

        return response.data
    }

    async logout(): Promise<void> {
        const refresh = localStorage.getItem('refresh_token')

        try {
            if (refresh) {
                await httpClient.post('/auth/logout/', {
                    refresh,
                })
            }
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
        const storedUser = localStorage.getItem('user')

        if (!storedUser) {
            return null
        }

        try {
            return JSON.parse(storedUser) as User
        } catch {
            return null
        }
    }

    getManagedBuildingId(): number | null {
        const user = this.getUser()

        const managedBuilding = user?.managed_buildings?.[0]

        return managedBuilding?.id ?? null
    }
}

export const authService = new AuthService()