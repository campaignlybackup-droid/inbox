-- Create custom types
CREATE TYPE user_role AS ENUM ('owner', 'admin', 'manager', 'agent', 'readonly');
CREATE TYPE conversation_status AS ENUM ('ai_active', 'human', 'resolved');
CREATE TYPE sender_type AS ENUM ('customer', 'ai', 'agent');

-- Organizations table
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    role user_role DEFAULT 'agent',
    full_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customers table
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name TEXT,
    phone TEXT,
    email TEXT,
    lead_score INTEGER DEFAULT 0,
    custom_fields JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Conversations table
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    status conversation_status DEFAULT 'ai_active',
    assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
    source TEXT,
    channel TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Messages table
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    sender_type sender_type NOT NULL,
    sender_id UUID, -- Can be null for AI or if sender is just the customer (linked via conversation)
    content TEXT,
    attachments JSONB DEFAULT '[]',
    status TEXT DEFAULT 'sent', -- sent, delivered, read
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Internal Notes table
CREATE TABLE internal_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    author_id UUID REFERENCES users(id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Labels table
CREATE TABLE labels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    color TEXT DEFAULT '#808080',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Conversation Labels (Many-to-Many)
CREATE TABLE conversation_labels (
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    label_id UUID REFERENCES labels(id) ON DELETE CASCADE,
    PRIMARY KEY (conversation_id, label_id)
);

-- Settings table
CREATE TABLE settings (
    org_id UUID PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
    webhook_urls JSONB DEFAULT '{}',
    brand_colors JSONB DEFAULT '{}',
    timezone TEXT DEFAULT 'UTC',
    language TEXT DEFAULT 'en',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE labels ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversation_labels ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Helper function to get the current user's organization
CREATE OR REPLACE FUNCTION get_current_org_id()
RETURNS UUID AS $$
    SELECT org_id FROM users WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER;

-- RLS Policies (Tenant Isolation)

-- Users can only see their own organization
CREATE POLICY "Users can view their own organization" ON organizations
    FOR SELECT USING (id = get_current_org_id());

-- Users can only see other users in their organization
CREATE POLICY "Users can view users in same org" ON users
    FOR SELECT USING (org_id = get_current_org_id());

-- Customers isolation
CREATE POLICY "Tenant isolation for customers" ON customers
    FOR ALL USING (org_id = get_current_org_id());

-- Conversations isolation
CREATE POLICY "Tenant isolation for conversations" ON conversations
    FOR ALL USING (org_id = get_current_org_id());

-- Messages isolation (join through conversations)
CREATE POLICY "Tenant isolation for messages" ON messages
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND conversations.org_id = get_current_org_id()
        )
    );

-- Notes isolation
CREATE POLICY "Tenant isolation for internal_notes" ON internal_notes
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = internal_notes.conversation_id
            AND conversations.org_id = get_current_org_id()
        )
    );

-- Labels isolation
CREATE POLICY "Tenant isolation for labels" ON labels
    FOR ALL USING (org_id = get_current_org_id());

-- Conversation Labels isolation
CREATE POLICY "Tenant isolation for conversation_labels" ON conversation_labels
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = conversation_labels.conversation_id
            AND conversations.org_id = get_current_org_id()
        )
    );

-- Settings isolation
CREATE POLICY "Tenant isolation for settings" ON settings
    FOR ALL USING (org_id = get_current_org_id());

-- Set up Realtime
-- Only include tables that the frontend needs realtime access to
alter publication supabase_realtime add table conversations;
alter publication supabase_realtime add table messages;
alter publication supabase_realtime add table internal_notes;
