import type { LoginRequest, LoginResponse, IAuthService } from '@/Domain/Services/Interface/IAuthService'

export class AuthService implements IAuthService {
  async login(data: LoginRequest): Promise<LoginResponse> {

    return {
      user: {
        id: '1',
        username: data.username,
        email: `${data.username}@example.com`,
        role: 'resident',
        firstName: 'Mobina',
        lastName: 'Rashidi',
      },
      token: 'mock-jwt-token',
    }
  }

  logout(): void {
    console.log('Logged out')
  }
}

export const authService = new AuthService()