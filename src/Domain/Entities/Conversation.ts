import type { User } from '@/Domain/Entities/User'

export interface ApiMessage {
  id: number
  conversation: number
  sender: {
    id: number
    username: string
    first_name: string
    last_name: string
    email: string
    role: string
  }
  text: string
  sent_at: string
  is_read: boolean
}

export interface ApiConversation {
  id: number
  participant_one: ApiMessage['sender']
  participant_two: ApiMessage['sender']
  created_at: string
  updated_at: string
  last_message: ApiMessage | null
  unread_count: number
}

export interface Message {
  id: number
  conversationId: number
  senderId: number
  text: string
  sentAt: string
  isRead: boolean
}

export interface Conversation {
  id: number
  participantOne: User
  participantTwo: User
  createdAt: string
  updatedAt: string
  lastMessage: Message | null
  unreadCount: number
}
