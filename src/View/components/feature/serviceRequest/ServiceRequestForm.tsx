import React from 'react'
import { Send } from 'lucide-react'
import { FormInput } from '@/View/components/common/FormInput'
import { FormSelect } from '@/View/components/common/FormSelect'
import { FormTextarea } from '@/View/components/common/FormTextarea'

const buildings = [
  { value: 1, label: 'Grand Horizon Tower' },
  { value: 2, label: 'Sunset Residence' },
]

const units = [
  { value: 1, label: 'Unit 101 - Floor 1' },
  { value: 2, label: 'Unit 202 - Floor 2' },
  { value: 3, label: 'Unit 303 - Floor 3' },
]

export const ServiceRequestForm: React.FC = () => {
  return (
    <div className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-3d border border-white/50 max-w-lg mx-auto">
      <h2 className="text-base md:text-xl font-bold text-slate-800 mb-4 md:mb-6">
        New Service Request
      </h2>

      <FormInput
        label="Title"
        placeholder="Enter request title"
        maxLength={200}
      />

      <FormSelect
        label="Building"
        options={buildings}
        placeholder="Select your building"
        required
      />

      <FormSelect
        label="Unit"
        options={units}
        placeholder="Select your unit"
      />

      <FormTextarea
        label="Description"
        placeholder="Describe the issue in detail..."
        rows={3}
      />

      <button
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 md:py-3 rounded-xl bg-resident-main text-white text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] shadow-3d mt-1"
      >
        Submit Request
        <Send size={16} />
      </button>
    </div>
  )
}