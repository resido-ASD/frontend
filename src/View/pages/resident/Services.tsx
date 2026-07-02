import { ServiceRequestForm } from '@/View/components/feature/serviceRequest/ServiceRequestForm'

export function ResidentServices() {
  return (
    <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
      <div className="max-w-5xl mx-auto">
        <ServiceRequestForm />
      </div>
    </div>
  )
}