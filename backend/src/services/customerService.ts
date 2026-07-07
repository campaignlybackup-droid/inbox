import { supabase } from '../config/supabaseClient';

export class CustomerService {
  async upsertCustomer(data: {
    org_id: string;
    phone: string;
    name?: string;
    email?: string;
    lead_score?: number;
    custom_fields?: Record<string, any>;
  }) {
    // We try to find a customer by phone and org_id first
    let { data: existingCustomer, error: searchError } = await supabase
      .from('customers')
      .select('*')
      .eq('org_id', data.org_id)
      .eq('phone', data.phone)
      .single();

    if (existingCustomer) {
      // Update existing customer
      const { data: updatedCustomer, error: updateError } = await supabase
        .from('customers')
        .update({
          name: data.name || existingCustomer.name,
          email: data.email || existingCustomer.email,
          lead_score: data.lead_score ?? existingCustomer.lead_score,
          custom_fields: { ...existingCustomer.custom_fields, ...data.custom_fields }
        })
        .eq('id', existingCustomer.id)
        .select()
        .single();
      
      if (updateError) throw updateError;
      return updatedCustomer;
    } else {
      // Create new customer
      const { data: newCustomer, error: insertError } = await supabase
        .from('customers')
        .insert([data])
        .select()
        .single();
      
      if (insertError) throw insertError;
      return newCustomer;
    }
  }

  async getCustomerById(customerId: string) {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('id', customerId)
      .single();

    if (error) throw error;
    return data;
  }
}
