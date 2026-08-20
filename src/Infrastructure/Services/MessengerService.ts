import type { IMessengerService } from '@/Domain/Services/Interface/IMessengerService'
import type { ApiConversation, ApiMessage, Conversation, Message } from '@/Domain/Entities/Conversation'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'

const mapMessage = (dto: ApiMessage): Message => ({
  id: dto.id,
  conversationId: dto.conversation,
  senderId: dto.sender.id,
  text: dto.text,
  sentAt: dto.sent_at,
  isRead: dto.is_read,
})

const mapSender = (sender: ApiMessage['sender']) => ({
  id: sender.id,
  username: sender.username,
  email: sender.email,
  role: sender.role as 'resident' | 'service_worker' | 'manager',
  firstName: sender.first_name,
  lastName: sender.last_name,
})

const mapConversation = (dto: ApiConversation): Conversation => ({
  id: dto.id,
  participantOne: mapSender(dto.participant_one),
  participantTwo: mapSender(dto.participant_two),
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
  lastMessage: dto.last_message ? mapMessage(dto.last_message) : null,
  unreadCount: dto.unread_count,
})

export class MessengerService implements IMessengerService {
  async listConversations(): Promise<Conversation[]> {
    const response = await httpClient.get<ApiConversation[]>('/messenger/conversations/')
    return response.data.map(mapConversation)
  }

  async getOrCreateConversation(participantId: number): Promise<Conversation> {
    const response = await httpClient.post<ApiConversation>('/messenger/conversations/', {
      participant_id: participantId,
    })
    return mapConversation(response.data)
  }

  async listMessages(conversationId: number): Promise<Message[]> {
    const response = await httpClient.get<ApiMessage[]>(
      `/messenger/conversations/${conversationId}/messages/`,
    )
    return response.data.map(mapMessage)
  }

  async sendMessage(conversationId: number, text: string): Promise<Message> {
    const response = await httpClient.post<ApiMessage>(
      `/messenger/conversations/${conversationId}/messages/`,
      { text },
    )
    return mapMessage(response.data)
  }

  async markRead(conversationId: number): Promise<void> {
    await httpClient.post(`/messenger/conversations/${conversationId}/read/`)
  }
}

export const messengerService = new MessengerService()
