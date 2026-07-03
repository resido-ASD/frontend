import React from 'react'
import { Loader2, Send } from 'lucide-react'
import { FormInput } from '@/View/components/common/FormInput'
import { FormTextarea } from '@/View/components/common/FormTextarea'
import { useServiceRequestForm } from '@/View/hooks/useServiceRequestForm'

export const ServiceRequestForm: React.FC = () => {
  const { form, setField, errors, isSubmitting, successMessage, submit } =
    useServiceRequestForm()

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    submit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-3d border border-white/50 max-w-lg mx-auto"
    >
      <h2 className="text-base md:text-xl font-bold text-slate-800 mb-4 md:mb-6">
        New Service Request
      </h2>

      {successMessage && (
        <div className="mb-4 rounded-xl bg-green-100 text-green-700 text-sm px-3 py-2">
          {successMessage}
        </div>
      )}

      {errors.non_field && (
        <div className="mb-4 rounded-xl bg-red-100 text-red-700 text-sm px-3 py-2">
          {errors.non_field}
        </div>
      )}

      <FormInput
        label="Title"
        name="title"
        placeholder="Enter request title"
        maxLength={200}
        value={form.title}
        onChange={(value) => setField('title', value)}
        error={errors.title}
        disabled={isSubmitting}
      />

      <FormInput
        label="Building ID"
        name="buildingId"
        type="number"
        placeholder="Enter building ID"
        value={form.buildingId}
        onChange={(value) => setField('buildingId', value)}
        error={errors.building_id}
        disabled={isSubmitting}
      />

      <FormInput
        label="Unit ID (Optional)"
        name="unitId"
        type="number"
        placeholder="Enter unit ID"
        value={form.unitId}
        onChange={(value) => setField('unitId', value)}
        error={errors.unit_id}
        disabled={isSubmitting}
      />

      <FormTextarea
        label="Description"
        placeholder="Describe the issue in detail..."
        rows={3}
        value={form.description}
        onChange={(value) => setField('description', value)}
        error={errors.description}
        disabled={isSubmitting}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 md:py-3 rounded-xl bg-resident-main text-white text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d mt-1 disabled:opacity-60 disabled:hover:scale-100"
      >
        {isSubmitting ? (
          <>
            Submitting
            <Loader2 size={16} className="animate-spin" />
          </>
        ) : (
          <>
            Submit Request
            <Send size={16} />
          </>
        )}
      </button>
    </form>
  )
}