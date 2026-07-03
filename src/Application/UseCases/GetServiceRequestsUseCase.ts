import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'
import type { IServiceRequestService } from '@/Domain/Services/Interface/IServiceRequestService'

export class GetServiceRequestsUseCase {
  constructor(
    private readonly serviceRequestService: IServiceRequestService
  ) {}

  execute(): Promise<ServiceRequest[]> {
    return this.serviceRequestService.list()
  }
}