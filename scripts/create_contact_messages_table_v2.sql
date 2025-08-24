-- Drop existing table if it exists to ensure clean creation
DROP TABLE IF EXISTS contact_messages;

-- Create contact_messages table for storing form submissions
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_read BOOLEAN DEFAULT FALSE
);

-- Enable RLS for security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policy to allow authenticated users to read all messages
CREATE POLICY "Allow authenticated users to read messages" ON contact_messages
  FOR SELECT USING (auth.role() = 'authenticated');

-- Create policy to allow anyone to insert messages (for contact form)
CREATE POLICY "Allow anyone to insert messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Insert a test record to verify table creation
INSERT INTO contact_messages (name, email, subject, message) 
VALUES ('Test User', 'test@example.com', 'Test Subject', 'This is a test message to verify table creation.');
