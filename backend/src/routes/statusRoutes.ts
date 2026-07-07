import { Router } from 'express';
import { StatusController } from '../controllers/statusController';

const router = Router();
const statusController = new StatusController();

// Update conversation status (e.g., ai_active to human)
router.post('/', statusController.updateStatus.bind(statusController));

export default router;
