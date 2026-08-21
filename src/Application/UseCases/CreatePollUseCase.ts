import type { Poll, CreatePollDTO } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'

export class CreatePollUseCase {
  constructor(private readonly pollService: IPollService) {}

  execute(data: CreatePollDTO): Promise<Poll> {
    return this.pollService.createPoll(data)
  }
}
