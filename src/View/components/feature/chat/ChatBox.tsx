import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, X, Send, MessageSquare } from 'lucide-react'
import type { User } from '@/Domain/Entities/User'
import type { Message } from '@/Domain/Entities/Conversation'

interface ChatBoxProps {
  contact: User
  currentUser: User | null
  messages: Message[]
  isLoading: boolean
  error: string | null
  onSend: (text: string) => void
  onClose: () => void
}

export const ChatBox: React.FC<ChatBoxProps> = ({
  contact,
  currentUser,
  messages,
  isLoading,
  error,
  onSend,
  onClose,
}) => {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    onSend(input)
    setInput('')
  }

  return (
    <div className="flex flex-col h-full bg-white md:bg-white/60 md:backdrop-blur-md md:rounded-2xl md:border md:border-white/50 overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 bg-white md:bg-transparent">
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition md:hidden"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-200 text-slate-600 font-bold text-sm flex-shrink-0">
          {contact.firstName?.[0] ?? contact.username[0].toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 text-sm truncate">
            {contact.firstName} {contact.lastName}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition hidden md:block"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-0">
        {isLoading && (
          <div className="flex items-center justify-center h-full">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
          </div>
        )}

        {!isLoading && error && (
          <div className="text-center text-sm text-red-500 py-4">{error}</div>
        )}

        {!isLoading && !error && messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <MessageSquare size={32} className="mb-2" />
            <p className="text-sm">No messages yet.</p>
            <p className="text-xs">Say hello!</p>
          </div>
        )}

        {!isLoading && !error && (() => {
          const firstUnreadIdx = messages.findIndex((m) => !m.isRead && m.senderId !== currentUser?.id)
          return messages.map((msg, idx) => {
            const isOwn = msg.senderId === currentUser?.id
            return (
              <React.Fragment key={msg.id}>
                {idx === firstUnreadIdx && (
                  <div className="flex items-center gap-2 my-2">
                    <div className="flex-1 h-px bg-red-300" />
                    <span className="text-[10px] font-medium text-red-400 whitespace-nowrap">New messages</span>
                    <div className="flex-1 h-px bg-red-300" />
                  </div>
                )}
                <div
                  className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                      isOwn
                        ? 'bg-blue-600 text-white rounded-br-md'
                        : 'bg-slate-100 text-slate-800 rounded-bl-md'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                    <p
                      className={`text-[10px] mt-1 ${
                        isOwn ? 'text-blue-200' : 'text-slate-400'
                      }`}
                    >
                      {new Date(msg.sentAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              </React.Fragment>
            )
          })
        })()}

        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-3 border-t border-slate-200"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="p-2.5 rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  )
}
