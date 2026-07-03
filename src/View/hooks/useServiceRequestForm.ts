import { useState } from 'react'
import { serviceRequestService } from '@/Infrastructure/Services/ServiceRequestService'
import type { ServiceRequestFormErrors } from '@/Domain/Types/ServiceRequestTypes'

interface ServiceRequestFormState {
  title: string
  description: string
  buildingId: string
  unitId: string
}

const initialState: ServiceRequestFormState = {
  title: '',
  description: '',
  buildingId: '',
  unitId: '',
}

export const useServiceRequestForm = () => {
  const [form, setForm] = useState<ServiceRequestFormState>(initialState)
  const [errors, setErrors] = useState<ServiceRequestFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const setField = (field: keyof ServiceRequestFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = (): ServiceRequestFormErrors => {
    const nextErrors: ServiceRequestFormErrors = {}

    if (!form.title.trim()) {
      nextErrors.title = 'Title is required.'
    }

    if (!form.description.trim()) {
      nextErrors.description = 'Description is required.'
    }

    if (!form.buildingId.trim()) {
      nextErrors.building_id = 'Building ID is required.'
    } else if (!/^\d+$/.test(form.buildingId.trim())) {
      nextErrors.building_id = 'Building ID must be a positive number.'
    }

    if (form.unitId.trim() && !/^\d+$/.test(form.unitId.trim())) {
      nextErrors.unit_id = 'Unit ID must be a positive number.'
    }

    return nextErrors
  }

  const submit = async () => {
    setSuccessMessage(null)
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    setErrors({})

    try {
      await serviceRequestService.create({
        title: form.title.trim(),
        description: form.description.trim(),
        buildingId: Number(form.buildingId),
        unitId: form.unitId.trim() ? Number(form.unitId) : null,
      })

      setForm(initialState)
      setSuccessMessage('Your request was submitted successfully.')
    } catch (err: any) {
      const data = err?.response?.data

      if (data && typeof data === 'object') {
        setErrors({
          title: data.title?.[0],
          description: data.description?.[0],
          building_id: data.building_id?.[0],
          unit_id: data.unit_id?.[0],
          non_field: data.detail || data.non_field_errors?.[0],
        })
      } else {
        setErrors({ non_field: 'Something went wrong. Please try again.' })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    form,
    setField,
    errors,
    isSubmitting,
    successMessage,
    submit,
  }
}