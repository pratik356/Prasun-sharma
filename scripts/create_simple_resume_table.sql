-- Create a simple dedicated resume table
CREATE TABLE IF NOT EXISTS resume_links (
  id SERIAL PRIMARY KEY,
  url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert a default empty record
INSERT INTO resume_links (url) VALUES ('') 
ON CONFLICT DO NOTHING;

-- Create or replace function to update the updated_at column
CREATE OR REPLACE FUNCTION update_resume_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_resume_updated_at_trigger ON resume_links;
CREATE TRIGGER update_resume_updated_at_trigger
  BEFORE UPDATE ON resume_links
  FOR EACH ROW
  EXECUTE FUNCTION update_resume_updated_at();
