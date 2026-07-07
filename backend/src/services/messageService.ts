import { MessageRepository } from '../repositories/messageRepository';

export class MessageService {
  private messageRepository: MessageRepository;

  constructor() {
    this.messageRepository = new MessageRepository();
  }

  async processIncomingMessage(data: {
    conversation_id: string;
    sender_type: 'customer' | 'ai' | 'agent';
    sender_id?: string;
    content: string;
  }) {
    // Business logic: When an incoming message arrives, save it to the DB
    return await this.messageRepository.createMessage({
      ...data,
      status: 'delivered'
    });
  }

  async getConversationMessages(conversationId: string) {
    return await this.messageRepository.getMessagesByConversation(conversationId);
  }
}
