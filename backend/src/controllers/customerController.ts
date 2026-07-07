import { Request, Response } from 'express';
import { CustomerService } from '../services/customerService';

const customerService = new CustomerService();

export class CustomerController {
  async upsertCustomer(req: Request, res: Response) {
    try {
      const { org_id, phone, name, email, lead_score, custom_fields } = req.body;
      
      if (!org_id || !phone) {
        return res.status(400).json({ error: 'Missing org_id or phone' });
      }

      const customer = await customerService.upsertCustomer({
        org_id, phone, name, email, lead_score, custom_fields
      });
      
      res.status(200).json(customer);
    } catch (error: any) {
      console.error('Error upserting customer:', error);
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
  }

  async getCustomer(req: Request, res: Response) {
    try {
      const { customerId } = req.params;
      const customer = await customerService.getCustomerById(customerId as string);
      res.status(200).json(customer);
    } catch (error: any) {
      console.error('Error fetching customer:', error);
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
  }
}
