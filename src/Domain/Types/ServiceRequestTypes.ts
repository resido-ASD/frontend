import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

export interface RequestCardProps {
  request: ServiceRequest
}

export interface StatusBadgeProps {
  status: string
}

export interface PaymentMethodBadgeProps {
  paymentMethod: string | null
}

export interface ServiceRequestFormErrors {
  title?: string
  description?: string
  building_id?: string
  unit_id?: string
  non_field?: string
}