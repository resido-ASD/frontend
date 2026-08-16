import type { WorkReport } from '@/Domain/Entities/WorkReport'

export interface WorkReportSubmission {
  amount: number
  description: string
}

export interface IWorkReportService {
  getForRequest(serviceRequestId: number): Promise<WorkReport>
  submit(serviceRequestId: number, data: WorkReportSubmission): Promise<WorkReport>
}