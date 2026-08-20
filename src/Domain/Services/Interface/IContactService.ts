import type { User } from '@/Domain/Entities/User'

export interface IContactService {
  list(): Promise<User[]>
}
