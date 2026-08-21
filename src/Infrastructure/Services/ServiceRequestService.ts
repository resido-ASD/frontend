import type {
  CreateServiceRequestInput,
  IServiceRequestService,
} from '@/Domain/Services/Interface/IServiceRequestService'

import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'
import type { User } from '@/Domain/Entities/User'

import { httpClient } from '@/Infrastructure/Configuration/HttpClient'
import { authService } from '@/Infrastructure/Services/AuthService'

import type {
  ApiServiceRequestDetail,
  ApiServiceRequestListItem,
  ApiUser,
} from '@/Infrastructure/Interfaces/ServiceRequestDto'

const mapUser = (user: ApiUser): User => ({
  id: user.id,
  username: user.username,
  email: user.email,
  role: user.role,
  firstName: user.first_name,
  lastName: user.last_name,
})

const mapListItem = (
  item: ApiServiceRequestListItem
): ServiceRequest => ({
  id: item.id,
  title: item.title,
  description: item.description,
  status: item.status,
  resident: mapUser(item.resident),
  assigned_worker: item.assigned_worker
    ? mapUser(item.assigned_worker)
    : null,
  building_id: item.building_id ?? item.building?.id ?? 0,
  unit_id: item.unit_id ?? item.unit?.id ?? null,
  payment_method: item.payment_method ?? null,
  budget: item.budget ?? null,
  created_at: item.created_at,
  updated_at: item.updated_at,
})

const mapDetailItem = (
    detail: ApiServiceRequestDetail,
    fallbackResident?: User
): ServiceRequest => ({
  id: detail.id,
  title: detail.title,
  description: detail.description,
  status: detail.status,
  resident: fallbackResident ?? {
    id: detail.resident_id,
    username: '',
    email: '',
    role: 'resident',
    firstName: 'Resident',
    lastName: `#${detail.resident_id}`
  },
  assigned_worker: null,
  building_id: detail.building_id,
  unit_id: detail.unit_id,
  payment_method: detail.payment_method ?? null,
  budget: detail.budget ?? null,
  created_at: detail.created_at,
  updated_at: detail.updated_at
})

export class ServiceRequestService implements IServiceRequestService {
  async create(data: CreateServiceRequestInput): Promise<ServiceRequest> {
    const response = await httpClient.post<ApiServiceRequestDetail>(
      '/service-requests/',
      {
        title: data.title,
        description: data.description,
        building_id: data.buildingId,
        unit_id: data.unitId ?? null,
      }
    )

    const detail = response.data
    const currentUser = authService.getUser()

    if (!currentUser) {
      throw new Error(
        'Authenticated user information is unavailable.'
      )
    }

    return {
      id: detail.id,
      title: detail.title,
      description: detail.description,
      status: detail.status,
      resident: currentUser,
      assigned_worker: null,
      building_id: detail.building_id,
      unit_id: detail.unit_id,
      payment_method: detail.payment_method ?? null,
      budget: detail.budget ?? null,
      created_at: detail.created_at,
      updated_at: detail.updated_at,
    }
  }

  async list(): Promise<ServiceRequest[]> {
    const response = await httpClient.get<ApiServiceRequestListItem[]>('/service-requests/')

    return response.data.map(mapListItem)
  }

  async listAssignedToWorker(
    workerId: number
  ): Promise<ServiceRequest[]> {
    const response = await httpClient.get<ApiServiceRequestListItem[]>(`/service-requests/workers/${workerId}/tasks/`)

    return response.data.map(mapListItem)
  }

  async listWorkers(): Promise<User[]> {
    const response = await httpClient.get<ApiUser[]>('/auth/workers/')
    return response.data.map(mapUser)
  }

  async assignWorker(requestId: number, workerId: number): Promise<ServiceRequest> {
    const response = await httpClient.patch<ApiServiceRequestDetail>(
        `/service-requests/${requestId}/assign/`,
        { worker_id: workerId }
    )
    return mapDetailItem(response.data)
  }

  async updateStatus(requestId: number, status: string): Promise<ServiceRequest> {
    const response = await httpClient.patch<ApiServiceRequestListItem>(
        `/service-requests/${requestId}/status/`,
        { status }
    )
    return mapListItem(response.data)
  }
}

export const serviceRequestService =
  new ServiceRequestService()