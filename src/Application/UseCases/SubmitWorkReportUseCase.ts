import type { IWorkReportService } from '@/Domain/Services/Interface/IWorkReportService'
import type { WorkReport } from '@/Domain/Entities/WorkReport'

export class SubmitWorkReportUseCase {
  constructor(private workReportService: IWorkReportService) {}

  async execute(
    serviceRequestId: number,
    amount: number,
    description: string
  ): Promise<WorkReport> {
    return await this.workReportService.submit(serviceRequestId, {
      amount,
      description,
    })
  }
}
