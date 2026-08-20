import type { Poll, PollResults, CreatePollDTO } from '@/Domain/Entities/Poll'

export interface IPollService {
  listManagerPolls(): Promise<Poll[]>
  getManagerPoll(pollId: number): Promise<Poll>
  getManagerPollResults(pollId: number): Promise<PollResults>
  createPoll(data: CreatePollDTO): Promise<Poll>
}
