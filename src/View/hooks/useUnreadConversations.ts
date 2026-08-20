import { useCallback, useEffect, useRef } from 'react'
import { useUnreadMessagesStore } from '@/stores/unreadMessages'
import { messengerService } from '@/Infrastructure/Services/MessengerService'
import { useAuth } from '@/View/hooks/useAuth'

const POLL_INTERVAL = 30000

export function useUnreadConversations() {
  const { user } = useAuth()
  const setConversations = useUnreadMessagesStore((s) => s.setConversations)
  const pollRef = useRef<ReturnType<typeof setInterval>>()

  const fetch = useCallback(async () => {
    if (!user) return
    try {
      const conversations = await messengerService.listConversations()
      setConversations(
        conversations.map((c) => ({
          conversationId: c.id,
          otherUserId:
            c.participantOne.id === user.id
              ? c.participantTwo.id
              : c.participantOne.id,
          unreadCount: c.unreadCount,
        })),
      )
    } catch {
      
    }
  }, [user, setConversations])

  useEffect(() => {
    void fetch()
    pollRef.current = setInterval(() => void fetch(), POLL_INTERVAL)
    return () => {
      if (pollRef.current) clearInterval(pollRef.current)
    }
  }, [fetch])

  return { refetch: fetch }
}
