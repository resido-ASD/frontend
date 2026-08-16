import type { IWorkReportService, WorkReportSubmission } from '@/Domain/Services/Interface/IWorkReportService'
import type { WorkReport } from '@/Domain/Entities/WorkReport'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'
import type { ApiWorkReport } from '@/Infrastructure/Interfaces/WorkReportDto'

const mapWorkReport = (dto: ApiWorkReport): WorkReport => ({
  id: dto.id,
  serviceRequestId: dto.service_request_id,
  workerId: dto.worker_id,
  amount: dto.amount,
  description: dto.description,
  submittedAt: dto.submitted_at,
  createdAt: dto.created_at,
})

export class WorkReportService implements IWorkReportService {
  async getForRequest(serviceRequestId: number): Promise<WorkReport> {
    const response = await httpClient.get<ApiWorkReport>(
      `/service-requests/${serviceRequestId}/work-report/`
    )
    return mapWorkReport(response.data)
  }

  async submit(
    serviceRequestId: number,
    data: WorkReportSubmission
  ): Promise<WorkReport> {
    const response = await httpClient.post<ApiWorkReport>(
      `/service-requests/${serviceRequestId}/work-report/`,
      {
        amount: data.amount,
        description: data.description,
      }
    )
    return mapWorkReport(response.data)
  }
}

export const workReportService = new WorkReportService()