import { Router } from 'express';
import { MessageController } from '../controllers/messageController';

const router = Router();
const messageController = new MessageController();

// Receive messages from external systems (like n8n)
router.post('/', messageController.receiveMessage.bind(messageController));

// Get messages for a specific conversation
router.get('/:conversationId', messageController.getMessages.bind(messageController));

export default router;
