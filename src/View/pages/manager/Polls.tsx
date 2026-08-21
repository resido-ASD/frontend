import { useState } from 'react'
import { Loader2, Vote } from 'lucide-react'
import type { Poll } from '@/Domain/Entities/Poll'
import { useManagerPolls } from '@/View/hooks/useManagerPolls'
import { useCreatePoll } from '@/View/hooks/useCreatePoll'
import { usePollDetail } from '@/View/hooks/usePollDetail'
import { usePollResults } from '@/View/hooks/usePollResults'
import { useClosePoll } from '@/View/hooks/useClosePoll'
import { useAuth } from '@/View/hooks/useAuth'
import { CreatePollForm } from '@/View/components/feature/poll/CreatePollForm'
import { PollCard } from '@/View/components/feature/poll/PollCard'
import { PollDetailModal } from '@/View/components/feature/poll/PollDetailModal'

export function Polls() {
  const { user } = useAuth()
  const { polls, isLoading, error: fetchError, refetch } = useManagerPolls()
  const { submitPoll, isSubmitting, error: createError } = useCreatePoll()
  const { poll: selectedPoll, fetchPoll, clearPoll } = usePollDetail()
  const { results, isLoading: isLoadingResults, fetchResults, clearResults } = usePollResults()
  const { closePoll, isClosing, error: closeError } = useClosePoll()
  const [selectedPollId, setSelectedPollId] = useState<number | null>(null)
  const buildingId = user?.role === 'manager'
                              ? user.managed_buildings?.[0]?.id
                              : undefined

  const handleCreatePoll = async (data: { question: string; description: string; options: string[] }) => {
    const currentBuildingId = user?.managed_buildings?.[0]?.id
    if (currentBuildingId === undefined) {
      return
    }

    try {
      await submitPoll({
        building_id: currentBuildingId,
        question: data.question,
        description: data.description,
        options: data.options,
      })
      await refetch()
    } catch (err) {
      console.error('Error creating poll:', err)
    }
  }

  const handlePollClick = (poll: Poll) => {
    setSelectedPollId(poll.id)
    fetchPoll(poll.id)
  }

  const handleCloseModal = () => {
    setSelectedPollId(null)
    clearPoll()
    clearResults()
  }

  const handleClosePoll = async (pollId: number): Promise<import('@/Domain/Entities/Poll').Poll | null> => {
    const closed = await closePoll(pollId)
    if (closed) {
      setSelectedPollId(null)
      clearPoll()
      clearResults()
      refetch()
    }
    return closed
  }

  return (
    <div className="flex flex-col gap-6 p-6 pb-28 md:p-8 md:pb-8 md:ml-24">
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold text-slate-800">
          Building Polls
        </h1>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
          <aside className="lg:col-span-1">
            <CreatePollForm
              onSubmitPoll={handleCreatePoll}
              buildingId={buildingId}
              isSubmitting={isSubmitting}
            />

            {(createError || fetchError) && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-600 font-medium">
                {createError || fetchError}
              </div>
            )}
          </aside>

          <main className="lg:col-span-2 space-y-4">
            {isLoading ? (
              <div className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 shadow-3d border border-white/50 flex items-center justify-center gap-2 text-slate-500 text-sm">
                <Loader2 size={18} className="animate-spin" />
                <span>Loading polls...</span>
              </div>
            ) : polls.length === 0 ? (
              <div className="bg-white/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-8 shadow-3d border border-white/50 text-center">
                <Vote className="mx-auto text-slate-400 mb-3" size={36} />
                <p className="text-sm font-semibold text-slate-700">
                  No polls created yet.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Use the form to create your first building poll.
                </p>
              </div>
            ) : (
              polls.map((poll) => (
                <PollCard
                  key={poll.id}
                  poll={poll}
                  onClick={handlePollClick}
                />
              ))
            )}
          </main>
        </div>
      </div>

      <PollDetailModal
        isOpen={selectedPollId !== null}
        onClose={handleCloseModal}
        poll={selectedPoll}
        results={results}
        isLoadingResults={isLoadingResults}
        onFetchResults={fetchResults}
        onClearResults={clearResults}
        onClosePoll={handleClosePoll}
        isClosingPoll={isClosing}
        closeError={closeError}
      />
    </div>
  )
}
