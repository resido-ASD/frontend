import type { User } from '@/Domain/Entities/User'
import type { IContactService } from '@/Domain/Services/Interface/IContactService'

export class GetContactsUseCase {
  constructor(private readonly contactService: IContactService) {}

  execute(): Promise<User[]> {
    return this.contactService.list()
  }
}
