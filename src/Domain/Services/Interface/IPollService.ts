import type { Poll, PollResults, CreatePollDTO, VoteDTO, VoteResponse } from '@/Domain/Entities/Poll'

export interface IPollService {
  listManagerPolls(): Promise<Poll[]>
  getManagerPoll(pollId: number): Promise<Poll>
  getManagerPollResults(pollId: number): Promise<PollResults>
  createPoll(data: CreatePollDTO): Promise<Poll>
  closePoll(pollId: number): Promise<Poll>
  listResidentPolls(): Promise<Poll[]>
  getResidentPoll(pollId: number): Promise<Poll>
  castVote(pollId: number, data: VoteDTO): Promise<VoteResponse>
}
