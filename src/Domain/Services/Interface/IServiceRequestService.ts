import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'
import type {User} from "@/Domain/Entities/User.ts";

export interface CreateServiceRequestInput {
  title: string
  description: string
  buildingId: number
  unitId?: number | null
}

export interface IServiceRequestService {
  create(data: CreateServiceRequestInput): Promise<ServiceRequest>
  list(): Promise<ServiceRequest[]>
  assignWorker(requestId: number, workerId: number): Promise<ServiceRequest>
  updateStatus(requestId: number, status: string): Promise<ServiceRequest>
  listWorkers(): Promise<User[]>
  listAssignedToWorker(workerId: number): Promise<ServiceRequest[]>
}