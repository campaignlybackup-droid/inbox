import { supabase } from '../config/supabaseClient';

export class MessageRepository {
  async createMessage(data: {
    conversation_id: string;
    sender_type: 'customer' | 'ai' | 'agent';
    sender_id?: string;
    content: string;
    status?: string;
  }) {
    const { data: message, error } = await supabase
      .from('messages')
      .insert([data])
      .select()
      .single();

    if (error) throw error;
    return message;
  }

  async getMessagesByConversation(conversationId: string) {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data;
  }
}
