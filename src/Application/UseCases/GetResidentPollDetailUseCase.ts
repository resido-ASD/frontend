import type { Poll } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'

export class GetResidentPollDetailUseCase {
  constructor(private readonly pollService: IPollService) {}

  execute(pollId: number): Promise<Poll> {
    return this.pollService.getResidentPoll(pollId)
  }
}
