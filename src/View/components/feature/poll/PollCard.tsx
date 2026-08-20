import { Calendar, ChevronRight, Vote, Users } from 'lucide-react'
import type { Poll } from '@/Domain/Entities/Poll'
import { formatRequestDate } from '@/utils/formatters'

interface PollCardProps {
  poll: Poll
  onClick: (poll: Poll) => void
}

export const PollCard: React.FC<PollCardProps> = ({ poll, onClick }) => {
  const formattedDate = formatRequestDate(poll.created_at)
  const isOpen = poll.status === 'OPEN'

  return (
    <div
      onClick={() => onClick(poll)}
      className="w-full bg-white/40 backdrop-blur-md rounded-2xl p-5 shadow-3d border border-white/50 hover:scale-[1.01] transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Vote size={16} className="text-slate-400 shrink-0" />
          <h3 className="text-base font-semibold text-slate-800 leading-tight">
            {poll.question}
          </h3>
        </div>
        <span
          className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
            isOpen
              ? 'bg-green-100 text-green-700'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {isOpen ? 'Open' : 'Closed'}
        </span>
      </div>

      {poll.description && (
        <p className="text-xs text-slate-500 mb-3 line-clamp-2">{poll.description}</p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-slate-400" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users size={13} className="text-slate-400" />
            <span>{poll.options.length} options</span>
          </div>
        </div>
        <ChevronRight size={16} className="text-slate-400" />
      </div>
    </div>
  )
}
