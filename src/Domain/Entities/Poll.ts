export interface PollOption {
  id: number
  text: string
}

export interface PollOptionResult extends PollOption {
  vote_count: number
  percentage: number
}

export interface Poll {
  id: number
  building_id: number
  building_name: string
  question: string
  description: string
  has_text_box: boolean
  status: 'OPEN' | 'CLOSED'
  options: PollOption[]
  created_at: string
  updated_at: string
}

export interface PollResults {
  id: number
  building_id: number
  building_name: string
  question: string
  status: 'OPEN' | 'CLOSED'
  total_votes: number
  options: PollOptionResult[]
}

export interface CreatePollDTO {
  building_id: number
  question: string
  description?: string
  has_text_box?: boolean
  options: string[]
}

export interface VoteDTO {
  option_id: number
  text_response?: string
}

export interface VoteResponse {
  id: number
  poll_id: number
  option_id: number
  text_response: string
  created_at: string
}
