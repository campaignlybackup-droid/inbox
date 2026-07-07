import { Request, Response } from 'express';
import { MessageService } from '../services/messageService';

const messageService = new MessageService();

export class MessageController {
  async receiveMessage(req: Request, res: Response) {
    try {
      const { conversation_id, sender_type, sender_id, content } = req.body;
      
      // Basic validation
      if (!conversation_id || !sender_type || !content) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const message = await messageService.processIncomingMessage({
        conversation_id,
        sender_type,
        sender_id,
        content
      });

      res.status(201).json(message);
    } catch (error: any) {
      console.error('Error receiving message:', error);
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
  }

  async getMessages(req: Request, res: Response) {
    try {
      const { conversationId } = req.params;
      const messages = await messageService.getConversationMessages(conversationId as string);
      res.status(200).json(messages);
    } catch (error: any) {
      console.error('Error fetching messages:', error);
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
  }
}
