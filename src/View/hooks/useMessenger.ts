import { useCallback, useEffect, useRef, useState } from 'react'
import type { User } from '@/Domain/Entities/User'
import type { Message } from '@/Domain/Entities/Conversation'
import { messengerService } from '@/Infrastructure/Services/MessengerService'
import { useUnreadMessagesStore } from '@/stores/unreadMessages'
import { getApiErrorMessage } from '@/utils/errorMessage'

const POLL_INTERVAL = 5000

export function useMessenger(currentUser: User | null) {
  const [activeContact, setActiveContact] = useState<User | null>(null)
  const [conversationId, setConversationId] = useState<number | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const pollRef = useRef<ReturnType<typeof setInterval>>()

  const stopPoll = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = undefined
    }
  }, [])

  const fetchMessages = useCallback(async (convId: number) => {
    try {
      const result = await messengerService.listMessages(convId)
      setMessages(result)
    } catch {
      
    }
  }, [])

  const openChat = useCallback(async (contact: User) => {
    if (activeContact?.id === contact.id) {
      setActiveContact(null)
      setConversationId(null)
      setMessages([])
      stopPoll()
      return
    }

    setActiveContact(contact)
    setIsLoading(true)
    setError(null)
    stopPoll()

    try {
      const conversation = await messengerService.getOrCreateConversation(contact.id)
      setConversationId(conversation.id)
      const msgs = await messengerService.listMessages(conversation.id)
      setMessages(msgs)
      await messengerService.markRead(conversation.id)
      useUnreadMessagesStore.getState().markConversationRead(conversation.id)

      stopPoll()
      pollRef.current = setInterval(() => {
        void fetchMessages(conversation.id)
      }, POLL_INTERVAL)
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'Failed to open chat.'))
    } finally {
      setIsLoading(false)
    }
  }, [activeContact, stopPoll, fetchMessages])

  const closeChat = useCallback(() => {
    setActiveContact(null)
    setConversationId(null)
    setMessages([])
    stopPoll()
  }, [stopPoll])

  const send = useCallback(async (text: string) => {
    if (!conversationId || !text.trim()) return

    const optimistic: Message = {
      id: Date.now(),
      conversationId,
      senderId: currentUser?.id ?? 0,
      text: text.trim(),
      sentAt: new Date().toISOString(),
      isRead: false,
    }
    setMessages((prev) => [...prev, optimistic])

    try {
      const sent = await messengerService.sendMessage(conversationId, text.trim())
      setMessages((prev) => prev.map((m) => (m.id === optimistic.id ? sent : m)))
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== optimistic.id))
    }
  }, [conversationId, currentUser])

  useEffect(() => {
    return () => stopPoll()
  }, [stopPoll])

  return {
    activeContact,
    messages,
    isLoading,
    error,
    openChat,
    closeChat,
    send,
  }
}
