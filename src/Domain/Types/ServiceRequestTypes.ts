import type { ServiceRequest } from '@/Domain/Entities/ServiceRequest'

export interface RequestCardProps {
  request: ServiceRequest
}

export interface StatusColorConfig {
  label: string
  color: string
  bgColor: string
}

export interface StatusBadgeProps {
  status: string
  config?: Record<string, StatusColorConfig>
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