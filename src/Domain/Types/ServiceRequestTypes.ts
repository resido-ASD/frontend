import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

export interface RequestCardProps {
  request: ServiceRequest
}

export interface StatusBadgeProps {
  status: string
}