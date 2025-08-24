-- Create resume table to store resume link
CREATE TABLE IF NOT EXISTS resume (
    id SERIAL PRIMARY KEY,
    resume_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create or replace function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_resume_updated_at 
    BEFORE UPDATE ON resume 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert a default empty record (optional)
INSERT INTO resume (resume_url) VALUES ('') 
ON CONFLICT DO NOTHING;
