import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

export interface CreateServiceRequestInput {
  title: string
  description: string
  buildingId: number
  unitId?: number | null
}

export interface IServiceRequestService {
  create(data: CreateServiceRequestInput): Promise<ServiceRequest>

  list(): Promise<ServiceRequest[]>

  listAssignedToWorker(workerId: number): Promise<ServiceRequest[]>
}