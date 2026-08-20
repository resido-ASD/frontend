import type { Poll, PollResults, CreatePollDTO } from '@/Domain/Entities/Poll'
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
}

export const pollService = new PollService()
