import { createPortal } from 'react-dom'
import { X, Vote, Calendar, BarChart3, Loader2, Lock } from 'lucide-react'
import type { Poll, PollResults } from '@/Domain/Entities/Poll'
import { formatRequestDate } from '@/utils/formatters'
import { useEffect } from 'react'

interface PollDetailModalProps {
  isOpen: boolean
  onClose: () => void
  poll: Poll | null
  results: PollResults | null
  isLoadingResults: boolean
  onFetchResults: (pollId: number) => void
  onClearResults: () => void
  onClosePoll?: (pollId: number) => Promise<Poll | null>
  isClosingPoll?: boolean
  closeError?: string | null
}

export const PollDetailModal: React.FC<PollDetailModalProps> = ({
  isOpen,
  onClose,
  poll,
  results,
  isLoadingResults,
  onFetchResults,
  onClearResults,
  onClosePoll,
  isClosingPoll,
  closeError,
}) => {
  useEffect(() => {
    if (isOpen && poll) {
      onFetchResults(poll.id)
    }
    return () => {
      if (!isOpen) onClearResults()
    }
  }, [isOpen, poll, onFetchResults, onClearResults])

  if (!isOpen || !poll) return null

  const formattedDate = formatRequestDate(poll.created_at)
  const isOpenStatus = poll.status === 'OPEN'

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
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl mb-2 bg-manager-content text-manager-main">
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

        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
            <BarChart3 size={14} />
            <span>Results</span>
          </div>

          {isLoadingResults ? (
            <div className="flex items-center justify-center gap-2 py-6 text-slate-500 text-xs">
              <Loader2 size={16} className="animate-spin" />
              <span>Loading results...</span>
            </div>
          ) : results ? (
            <div className="space-y-3">
              <p className="text-[11px] text-slate-500">
                Total votes: <span className="font-semibold text-slate-700">{results.total_votes}</span>
              </p>
              {results.options.map((option) => (
                <div key={option.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-700">{option.text}</span>
                    <span className="text-[11px] text-slate-500">
                      {option.vote_count} votes ({option.percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-manager-main rounded-full transition-all duration-500"
                      style={{ width: `${option.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {poll.options.map((option) => (
                <div
                  key={option.id}
                  className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl"
                >
                  <span className="text-xs text-slate-700">{option.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {isOpenStatus && onClosePoll && (
          <div className="pt-2 border-t border-slate-100">
            {closeError && (
              <p className="text-xs text-red-500 mb-2">{closeError}</p>
            )}
            <button
              type="button"
              onClick={() => onClosePoll(poll.id)}
              disabled={isClosingPoll}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition-colors disabled:opacity-50"
            >
              {isClosingPoll ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Lock size={16} />
              )}
              {isClosingPoll ? 'Closing...' : 'Close Poll'}
            </button>
          </div>
        )}
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
