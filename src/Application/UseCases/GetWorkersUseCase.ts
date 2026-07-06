import type { User } from '@/Domain/Entities/User'
import type { IServiceRequestService } from "@/Domain/Services/Interface/IServiceRequestService"

export class GetWorkersUseCase {
    constructor(private readonly serviceRequestService: IServiceRequestService) {}

    execute(): Promise<User[]> {
        return this.serviceRequestService.listWorkers()
    }
}