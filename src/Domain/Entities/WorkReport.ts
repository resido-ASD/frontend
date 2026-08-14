export interface WorkReport {
  id: number
  serviceRequestId: number
  workerId: number
  amount: number
  description: string
  submittedAt: string
  createdAt: string
}