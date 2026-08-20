import { useState, useCallback, useEffect } from 'react'
import { Vote } from 'lucide-react'
import type { Poll, VoteDTO } from '@/Domain/Entities/Poll'
import { useResidentPolls } from '@/View/hooks/useResidentPolls'
import { useResidentPollDetail } from '@/View/hooks/useResidentPollDetail'
import { useVotePoll } from '@/View/hooks/useVotePoll'
import { useAuth } from '@/View/hooks/useAuth'
import { PollCard } from '@/View/components/feature/poll/PollCard'
import { PollVoteModal } from '@/View/components/feature/poll/PollVoteModal'

export function ResidentPolls() {
  const { user } = useAuth()
  const { polls, isLoading, error, refetch } = useResidentPolls()
  const { poll: selectedPoll, isLoading: isLoadingPoll, fetchPoll, clearPoll } = useResidentPollDetail()
  const { vote, isSubmitting, error: voteError, clearError } = useVotePoll()
  const [selectedPollId, setSelectedPollId] = useState<number | null>(null)
  const votedStorageKey = `voted_polls_${user?.id ?? 'anon'}`
  const [votedIds, setVotedIds] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(votedStorageKey)
      return stored ? new Set(JSON.parse(stored)) : new Set()
    } catch {
      return new Set()
    }
  })

  useEffect(() => {
    localStorage.setItem(votedStorageKey, JSON.stringify([...votedIds]))
  }, [votedIds, votedStorageKey])

  const handlePollClick = (poll: Poll) => {
    if (votedIds.has(poll.id)) return
    setSelectedPollId(poll.id)
    fetchPoll(poll.id)
  }

  const handleVote = useCallback(async (pollId: number, data: VoteDTO) => {
    const success = await vote(pollId, data)
    if (success) {
      setVotedIds((prev) => new Set(prev).add(pollId))
    }
    return success
  }, [vote])

  const handleCloseModal = () => {
    setSelectedPollId(null)
    clearPoll()
    clearError()
    void refetch()
  }

  return (
    <div className="px-4 md:px-6 pb-28 md:pb-6 md:ml-24 pt-2 md:py-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Polls</h1>

          {!isLoading && !error && (
            <span className="text-sm text-slate-500">
              {polls.length} items
            </span>
          )}
        </div>

        {isLoading && (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 animate-pulse rounded-2xl border border-white/50 bg-white/40"
              />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
            <p className="mb-3 text-sm text-red-700">{error}</p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
            >
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && polls.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center">
            <Vote size={22} className="mx-auto mb-2 text-slate-400" />
            <p className="text-sm font-medium text-slate-600">
              No polls have been published yet.
            </p>
          </div>
        )}

        {!isLoading && !error && polls.length > 0 && (
          <div className="flex flex-col gap-3">
            {polls.map((poll) => (
              <PollCard
                key={poll.id}
                poll={poll}
                onClick={handlePollClick}
                hasVoted={votedIds.has(poll.id)}
              />
            ))}
          </div>
        )}
      </div>

      <PollVoteModal
        isOpen={selectedPollId !== null}
        onClose={handleCloseModal}
        poll={selectedPoll}
        isLoadingPoll={isLoadingPoll}
        onVote={handleVote}
        isVoting={isSubmitting}
        voteError={voteError}
        onClearVoteError={clearError}
        hasVoted={selectedPollId !== null && votedIds.has(selectedPollId)}
      />
    </div>
  )
}
