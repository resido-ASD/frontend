import type { IWorkReportService } from '@/Domain/Services/Interface/IWorkReportService'
import type { WorkReport } from '@/Domain/Entities/WorkReport'

export class GetWorkReportUseCase {
  constructor(private workReportService: IWorkReportService) {}

  async execute(serviceRequestId: number): Promise<WorkReport> {
    return await this.workReportService.getForRequest(serviceRequestId)
  }
}