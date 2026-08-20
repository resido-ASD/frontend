import type { Poll } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'

export class GetManagerPollDetailUseCase {
  constructor(private readonly pollService: IPollService) {}

  execute(pollId: number): Promise<Poll> {
    return this.pollService.getManagerPoll(pollId)
  }
}
