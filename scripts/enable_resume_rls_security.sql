-- Enable Row Level Security on resume table
ALTER TABLE public.resume ENABLE ROW LEVEL SECURITY;

-- Policy: Only authenticated users can read resume data
CREATE POLICY "Allow authenticated users to read resume" ON public.resume
    FOR SELECT
    TO authenticated
    USING (true);

-- Policy: Only authenticated users can insert resume data
CREATE POLICY "Allow authenticated users to insert resume" ON public.resume
    FOR INSERT
    TO authenticated
    WITH CHECK (true);

-- Policy: Only authenticated users can update resume data
CREATE POLICY "Allow authenticated users to update resume" ON public.resume
    FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Policy: Only authenticated users can delete resume data
CREATE POLICY "Allow authenticated users to delete resume" ON public.resume
    FOR DELETE
    TO authenticated
    USING (true);

-- Grant necessary permissions to authenticated role
GRANT SELECT, INSERT, UPDATE, DELETE ON public.resume TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE resume_id_seq TO authenticated;
