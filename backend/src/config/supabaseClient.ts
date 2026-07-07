import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn('Warning: Supabase environment variables are not set.');
}

// Use the Service Role Key for backend administrative tasks (bypasses RLS if needed, though we should be careful)
export const supabase = createClient(supabaseUrl, supabaseServiceKey);
