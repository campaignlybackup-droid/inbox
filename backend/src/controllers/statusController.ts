import { Request, Response } from 'express';
import { StatusService } from '../services/statusService';

const statusService = new StatusService();

export class StatusController {
  async updateStatus(req: Request, res: Response) {
    try {
      const { conversation_id, status } = req.body;
      
      if (!conversation_id || !status) {
        return res.status(400).json({ error: 'Missing conversation_id or status' });
      }

      const validStatuses = ['ai_active', 'human', 'resolved'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: 'Invalid status' });
      }

      const conversation = await statusService.updateConversationStatus(conversation_id, status);
      res.status(200).json(conversation);
    } catch (error: any) {
      console.error('Error updating status:', error);
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
  }
}
