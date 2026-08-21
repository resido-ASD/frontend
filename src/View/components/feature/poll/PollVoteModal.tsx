import { createPortal } from 'react-dom'
import { useState, useEffect } from 'react'
import { X, Vote, Calendar, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import type { Poll, VoteDTO } from '@/Domain/Entities/Poll'
import { formatRequestDate } from '@/utils/formatters'

interface PollVoteModalProps {
  isOpen: boolean
  onClose: () => void
  poll: Poll | null
  isLoadingPoll: boolean
  onVote: (pollId: number, data: VoteDTO) => Promise<boolean>
  isVoting: boolean
  voteError: string | null
  onClearVoteError: () => void
  hasVoted: boolean
}

export const PollVoteModal: React.FC<PollVoteModalProps> = ({
  isOpen,
  onClose,
  poll,
  isLoadingPoll,
  onVote,
  isVoting,
  voteError,
  onClearVoteError,
  hasVoted,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null)
  const [voteSuccess, setVoteSuccess] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setSelectedOptionId(null)
      setVoteSuccess(false)
      onClearVoteError()
    }
  }, [isOpen, onClearVoteError])

  const handleVote = async () => {
    if (!poll || selectedOptionId === null) return
    const success = await onVote(poll.id, { option_id: selectedOptionId })
    if (success) {
      setVoteSuccess(true)
    }
  }

  const isOpenStatus = poll?.status === 'OPEN'
  const canVote = isOpenStatus && !hasVoted && !isVoting

  if (!isOpen) return null

  if (isLoadingPoll || !poll) {
    return createPortal(
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-3d border border-white/70 flex items-center justify-center gap-2 text-slate-500 text-sm">
          <Loader2 size={18} className="animate-spin" />
          <span>Loading poll...</span>
        </div>
      </div>,
      document.body
    )
  }

  const formattedDate = formatRequestDate(poll.created_at)

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-3d border border-white/70 relative max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl mb-2 bg-resident-content text-resident-main">
            <Vote size={22} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">{poll.question}</h2>
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-2">
            <Calendar size={13} className="text-slate-400" />
            <span>{formattedDate}</span>
            <span>·</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                isOpenStatus
                  ? 'bg-green-100 text-green-700'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {isOpenStatus ? 'Open' : 'Closed'}
            </span>
          </div>
        </div>

        {poll.description && (
          <div className="mb-5 p-3.5 rounded-2xl bg-white/90 border border-white/70 shadow-xs">
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {poll.description}
            </p>
          </div>
        )}

        {voteSuccess && (
          <div className="mb-5 p-3 rounded-xl bg-green-50 border border-green-200 flex items-center gap-2 text-sm text-green-700">
            <CheckCircle2 size={16} className="shrink-0" />
            <span>Your vote has been recorded.</span>
          </div>
        )}

        {voteError && (
          <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-sm text-red-700">
            <AlertCircle size={16} className="shrink-0" />
            <span>{voteError}</span>
          </div>
        )}

        {!isOpenStatus && !hasVoted && (
          <div className="mb-5 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2 text-sm text-slate-600">
            <AlertCircle size={16} className="shrink-0" />
            <span>This poll is closed and no longer accepts votes.</span>
          </div>
        )}

        <div className="mb-5">
          <p className="text-xs font-semibold text-slate-500 mb-3">Options</p>
          <div className="space-y-2">
            {poll.options.map((option) => {
              const isSelected = selectedOptionId === option.id
              const isDisabled = !canVote
              return (
                <label
                  key={option.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    isDisabled
                      ? 'bg-slate-50 border-slate-200 cursor-not-allowed opacity-60'
                      : isSelected
                        ? 'bg-resident-content/10 border-resident-main/30 cursor-pointer'
                        : 'bg-white border-slate-200 hover:border-slate-300 cursor-pointer'
                  }`}
                >
                  <input
                    type="radio"
                    name="poll-option"
                    value={option.id}
                    checked={isSelected}
                    disabled={isDisabled}
                    onChange={() => setSelectedOptionId(option.id)}
                    className="accent-resident-main"
                  />
                  <span className="text-sm text-slate-700">{option.text}</span>
                </label>
              )
            })}
          </div>
        </div>

        {canVote && (
          <button
            type="button"
            onClick={() => void handleVote()}
            disabled={selectedOptionId === null || isVoting}
            className="w-full py-2.5 rounded-xl bg-resident-main text-white text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isVoting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Voting...</span>
              </>
            ) : (
              <>
                <Vote size={16} />
                <span>Cast Vote</span>
              </>
            )}
          </button>
        )}

        {!canVote && !voteSuccess && !voteError && hasVoted && (
          <div className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-500 text-sm font-semibold text-center">
            You have already voted
          </div>
        )}
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
