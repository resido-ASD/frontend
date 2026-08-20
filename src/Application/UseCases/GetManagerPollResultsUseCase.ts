import type { PollResults } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'

export class GetManagerPollResultsUseCase {
  constructor(private readonly pollService: IPollService) {}

  execute(pollId: number): Promise<PollResults> {
    return this.pollService.getManagerPollResults(pollId)
  }
}
