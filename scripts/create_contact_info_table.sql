-- Create contact_info table for storing contact information
CREATE TABLE IF NOT EXISTS contact_info (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  field_name VARCHAR(50) NOT NULL UNIQUE,
  display_label VARCHAR(100) NOT NULL,
  field_value TEXT NOT NULL,
  icon VARCHAR(50) NOT NULL,
  is_visible BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default contact information
INSERT INTO contact_info (field_name, display_label, field_value, icon, display_order) VALUES
('email', 'Email', 'prasun.sharma@email.com', 'email', 1),
('phone', 'Phone', '+1 (555) 123-4567', 'phone', 2),
('location', 'Location', 'New York, NY', 'location', 3),
('linkedin', 'LinkedIn', 'linkedin.com/in/prasun-sharma', 'linkedin', 4)
ON CONFLICT (field_name) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access to contact_info" ON contact_info
  FOR SELECT USING (is_visible = true);

-- Create policy to allow authenticated users to manage contact_info
CREATE POLICY "Allow authenticated users to manage contact_info" ON contact_info
  FOR ALL USING (auth.role() = 'authenticated');
