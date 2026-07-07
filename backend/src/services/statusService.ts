import { supabase } from '../config/supabaseClient';

export class StatusService {
  async updateConversationStatus(conversationId: string, status: 'ai_active' | 'human' | 'resolved') {
    // 1. Update the status in the database
    const { data: conversation, error } = await supabase
      .from('conversations')
      .update({ status })
      .eq('id', conversationId)
      .select()
      .single();

    if (error) throw error;

    // 2. Fetch the organization's webhook URL for status changes to notify n8n
    const { data: orgData } = await supabase
      .from('settings')
      .select('webhook_urls')
      .eq('org_id', conversation.org_id)
      .single();

    const statusWebhookUrl = orgData?.webhook_urls?.status_change;

    // 3. Trigger webhook if configured (this tells n8n to pause or resume AI)
    if (statusWebhookUrl) {
      try {
        await fetch(statusWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            conversation_id: conversation.id,
            status: conversation.status,
            timestamp: new Date().toISOString()
          })
        });
      } catch (webhookError) {
        console.error('Failed to trigger status webhook to n8n:', webhookError);
        // We don't throw here because we still want the DB update to succeed
      }
    }

    return conversation;
  }
}
