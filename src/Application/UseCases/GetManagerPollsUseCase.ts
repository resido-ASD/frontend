import type { Poll } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'

export class GetManagerPollsUseCase {
  constructor(private readonly pollService: IPollService) {}

  execute(): Promise<Poll[]> {
    return this.pollService.listManagerPolls()
  }
}
