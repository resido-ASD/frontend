import type { Poll } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'

export class GetResidentPollsUseCase {
  constructor(private readonly pollService: IPollService) {}

  execute(): Promise<Poll[]> {
    return this.pollService.listResidentPolls()
  }
}
