import React, { useEffect } from 'react'
import { Loader2, Send } from 'lucide-react'
import { FormInput } from '@/View/components/common/FormInput'
import { FormTextarea } from '@/View/components/common/FormTextarea'
import { useServiceRequestForm } from '@/View/hooks/useServiceRequestForm'
import { useBuildingOptions } from '@/View/hooks/useBuildingOptions'

export const ServiceRequestForm: React.FC = () => {
  const { form, setField, errors, isSubmitting, successMessage, submit } =
    useServiceRequestForm()
  const { buildings, loading: buildingsLoading } = useBuildingOptions()

  const selectedBuilding = buildings.find(b => b.id === Number(form.buildingId))

  useEffect(() => {
    if (form.buildingId) {
      setField('unitId', '')
    }
  }, [form.buildingId])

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

      <div className="mb-3">
        <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">
          Building
        </label>
        <select
          value={form.buildingId}
          onChange={(e) => setField('buildingId', e.target.value)}
          disabled={isSubmitting || buildingsLoading}
          className={`w-full px-3 py-2 md:px-4 md:py-3 rounded-xl bg-white/60 border outline-none text-sm text-slate-800 transition-all disabled:opacity-60 ${
            errors.building_id
              ? 'border-red-400 focus:border-red-400'
              : 'border-white/50 focus:border-resident-main'
          }`}
        >
          <option value="">{buildingsLoading ? 'Loading buildings...' : 'Select a building'}</option>
          {buildings.map(b => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
        {errors.building_id && <p className="mt-1 text-xs text-red-500">{errors.building_id}</p>}
      </div>

      <div className="mb-3">
        <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">
          Unit (Optional)
        </label>
        <select
          value={form.unitId}
          onChange={(e) => setField('unitId', e.target.value)}
          disabled={isSubmitting || !form.buildingId}
          className={`w-full px-3 py-2 md:px-4 md:py-3 rounded-xl bg-white/60 border outline-none text-sm text-slate-800 transition-all disabled:opacity-60 ${
            errors.unit_id
              ? 'border-red-400 focus:border-red-400'
              : 'border-white/50 focus:border-resident-main'
          }`}
        >
          <option value="">{form.buildingId ? 'Select a unit (optional)' : 'Select a building first'}</option>
          {selectedBuilding?.units.map(u => (
            <option key={u.id} value={u.id}>Unit {u.unit_number} - Floor {u.floor_number}</option>
          ))}
        </select>
        {errors.unit_id && <p className="mt-1 text-xs text-red-500">{errors.unit_id}</p>}
      </div>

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
