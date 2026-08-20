import type { VoteDTO, VoteResponse } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'

export class CastVoteUseCase {
  constructor(private readonly pollService: IPollService) {}

  execute(pollId: number, data: VoteDTO): Promise<VoteResponse> {
    return this.pollService.castVote(pollId, data)
  }
}
