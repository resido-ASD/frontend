import type { Poll, PollResults, CreatePollDTO, VoteDTO, VoteResponse } from '@/Domain/Entities/Poll'
import type { IPollService } from '@/Domain/Services/Interface/IPollService'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'

export class PollService implements IPollService {
  async listManagerPolls(): Promise<Poll[]> {
    const response = await httpClient.get<Poll[]>('/polls/')
    return response.data
  }

  async getManagerPoll(pollId: number): Promise<Poll> {
    const response = await httpClient.get<Poll>(`/polls/${pollId}/`)
    return response.data
  }

  async getManagerPollResults(pollId: number): Promise<PollResults> {
    const response = await httpClient.get<PollResults>(`/polls/${pollId}/results/`)
    return response.data
  }

  async createPoll(data: CreatePollDTO): Promise<Poll> {
    const response = await httpClient.post<Poll>('/polls/', data)
    return response.data
  }

  async closePoll(pollId: number): Promise<Poll> {
    const response = await httpClient.post<Poll>(`/polls/${pollId}/close/`)
    return response.data
  }

  async listResidentPolls(): Promise<Poll[]> {
    const response = await httpClient.get<Poll[]>('/polls/feed/')
    return response.data
  }

  async getResidentPoll(pollId: number): Promise<Poll> {
    const response = await httpClient.get<Poll>(`/polls/feed/${pollId}/`)
    return response.data
  }

  async castVote(pollId: number, data: VoteDTO): Promise<VoteResponse> {
    const response = await httpClient.post<VoteResponse>(`/polls/feed/${pollId}/vote/`, data)
    return response.data
  }
}

export const pollService = new PollService()
