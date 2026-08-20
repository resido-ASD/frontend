import { create } from 'zustand'

interface ConversationUnread {
  conversationId: number
  otherUserId: number
  unreadCount: number
}

export const useUnreadMessagesStore = create<{
  conversations: ConversationUnread[]
  totalUnread: number
  setConversations: (conversations: ConversationUnread[]) => void
  markConversationRead: (conversationId: number) => void
}>((set) => ({
  conversations: [],
  totalUnread: 0,
  setConversations: (conversations) =>
    set({
      conversations,
      totalUnread: conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    }),
  markConversationRead: (conversationId) =>
    set((state) => {
      const updated = state.conversations.map((c) =>
        c.conversationId === conversationId ? { ...c, unreadCount: 0 } : c,
      )
      return {
        conversations: updated,
        totalUnread: updated.reduce((sum, c) => sum + c.unreadCount, 0),
      }
    }),
}))
