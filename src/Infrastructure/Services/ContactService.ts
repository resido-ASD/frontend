import type { User } from '@/Domain/Entities/User'
import type { IContactService } from '@/Domain/Services/Interface/IContactService'
import type { ApiContact } from '@/Infrastructure/Interfaces/ContactDto'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'

const mapContact = (dto: ApiContact): User => ({
  id: dto.id,
  username: dto.username,
  email: dto.email,
  role: dto.role,
  firstName: dto.first_name,
  lastName: dto.last_name,
  managerApprovalStatus: dto.manager_approval_status,
})

export class ContactService implements IContactService {
  async list(): Promise<User[]> {
    const response = await httpClient.get<ApiContact[]>('/messenger/contacts/')
    return response.data.map(mapContact)
  }

  async search(query: string): Promise<User[]> {
    const response = await httpClient.get<ApiContact[]>('/messenger/users/search/', {
      params: { q: query },
    })
    return response.data.map(mapContact)
  }
}

export const contactService = new ContactService()
