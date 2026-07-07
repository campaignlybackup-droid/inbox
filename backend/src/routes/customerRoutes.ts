import { Router } from 'express';
import { CustomerController } from '../controllers/customerController';

const router = Router();
const customerController = new CustomerController();

// Upsert (Create or Update) customer from external systems (like n8n)
router.post('/', customerController.upsertCustomer.bind(customerController));

// Get customer by ID
router.get('/:customerId', customerController.getCustomer.bind(customerController));

export default router;
