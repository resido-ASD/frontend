import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'
import type { IServiceRequestService } from '@/Domain/Services/Interface/IServiceRequestService'

export class AssignWorkerUseCase {
    constructor(
        private readonly serviceRequestService: IServiceRequestService
    ) {}

    async execute(requestId: number, workerId: number): Promise<ServiceRequest> {

        return this.serviceRequestService.assignWorker(requestId, workerId)
    }
}