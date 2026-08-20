import type { Conversation, Message } from '@/Domain/Entities/Conversation'

export interface IMessengerService {
  listConversations(): Promise<Conversation[]>
  getOrCreateConversation(participantId: number): Promise<Conversation>
  listMessages(conversationId: number): Promise<Message[]>
  sendMessage(conversationId: number, text: string): Promise<Message>
  markRead(conversationId: number): Promise<void>
}
