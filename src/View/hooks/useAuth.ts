import { useState } from 'react'
import type { User } from '@/Domain/Entities/User'

const mockUser: User = {
  id: '1',
  username: 'mobina',
  email: 'mobina@gmail.com',
  role: 'resident',
  firstName: 'Mobina',
  lastName: 'Rashidi',
  buildingName: 'Grand Horizon Tower',
}

export const useAuth = () => {
  const [user] = useState<User | null>(mockUser)

  const logout = () => {
    console.log('Logout clicked')
    window.location.href = '/login'
  }

  return {
    user,
    isAuthenticated: !!user,
    logout,
  }
}