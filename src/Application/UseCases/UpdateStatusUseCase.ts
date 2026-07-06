import type { IServiceRequestService } from '@/Domain/Services/Interface/IServiceRequestService'
import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

export class UpdateStatusUseCase {
    constructor(private serviceRequestService: IServiceRequestService) {}

    async execute(requestId: number, status: string): Promise<ServiceRequest> {
        return await this.serviceRequestService.updateStatus(requestId, status)
    }
}