import { useState } from 'react'
import { Send, Loader2, Plus, X, Vote } from 'lucide-react'
import { RoleConfig, UserRole } from '@/Domain/Enums/UserRole'

interface CreatePollFormProps {
  onSubmitPoll: (data: {
    question: string
    description: string
    options: string[]
  }) => Promise<void>
  buildingId?: number
  isSubmitting?: boolean
}

export const CreatePollForm: React.FC<CreatePollFormProps> = ({
  onSubmitPoll,
  buildingId,
  isSubmitting = false,
}) => {
  const [question, setQuestion] = useState('')
  const [description, setDescription] = useState('')
  const [options, setOptions] = useState(['', ''])
  const [validationError, setValidationError] = useState<string | null>(null)

  const managerConfig = RoleConfig[UserRole.MANAGER]

  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, ''])
    }
  }

  const removeOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index))
    }
  }

  const updateOption = (index: number, value: string) => {
    const updated = [...options]
    updated[index] = value
    setOptions(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!buildingId) {
      setValidationError('No building associated with your account.')
      return
    }

    if (!question.trim()) {
      setValidationError('Question is required.')
      return
    }

    const trimmedOptions = options.map((o) => o.trim()).filter(Boolean)
    if (trimmedOptions.length < 2) {
      setValidationError('At least two options are required.')
      return
    }

    setValidationError(null)

    try {
      await onSubmitPoll({
        question: question.trim(),
        description: description.trim(),
        options: trimmedOptions,
      })
      setQuestion('')
      setDescription('')
      setOptions(['', ''])
    } catch {
      
    }
  }

  return (
    <div className="bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-sm border border-slate-100 w-full transition-all">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100">
        <div className={`p-2 rounded-xl flex-shrink-0 ${managerConfig.contentColor} ${managerConfig.textColor}`}>
          <Vote size={18} />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-800">New Poll</h2>
          <p className="text-[11px] text-slate-500">Create a poll for building residents</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1">
          <label htmlFor="poll-question" className="block text-xs font-semibold text-slate-700">
            Question <span className="text-red-500">*</span>
          </label>
          <input
            id="poll-question"
            type="text"
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value)
              if (validationError) setValidationError(null)
            }}
            placeholder="e.g., Preferred gym hours?"
            className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-all"
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="poll-desc" className="block text-xs font-semibold text-slate-700">
            Description <span className="text-[10px] font-normal text-slate-400">(Optional)</span>
          </label>
          <textarea
            id="poll-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add context for the poll..."
            className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-all resize-none"
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            Options <span className="text-red-500">*</span>
            <span className="text-[10px] font-normal text-slate-400 ml-1">(min 2)</span>
          </label>
          {options.map((opt, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <input
                type="text"
                value={opt}
                onChange={(e) => {
                  updateOption(index, e.target.value)
                  if (validationError) setValidationError(null)
                }}
                placeholder={`Option ${index + 1}`}
                className="flex-1 px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-all"
                disabled={isSubmitting}
              />
              {options.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeOption(index)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all cursor-pointer"
                  disabled={isSubmitting}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ))}
          {options.length < 6 && (
            <button
              type="button"
              onClick={addOption}
              className="flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-700 transition-all cursor-pointer mt-1"
              disabled={isSubmitting}
            >
              <Plus size={13} />
              Add option
            </button>
          )}
        </div>

        {validationError && (
          <p className="text-[11px] text-red-500 font-medium">{validationError}</p>
        )}

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={isSubmitting || !buildingId}
            className={`flex items-center justify-center gap-1.5 px-4 py-2 ${managerConfig.mainColor} text-white text-xs font-semibold rounded-xl shadow-md transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer`}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Creating...</span>
              </>
            ) : (
              <>
                <Send size={14} />
                <span>Create Poll</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
