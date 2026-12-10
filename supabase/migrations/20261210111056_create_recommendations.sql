
-- =========================================================
-- TECHMINDVERSE / SHEDDY DE CODER
-- Recommendations and Social Proof
-- =========================================================

CREATE TABLE IF NOT EXISTS public.recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  position VARCHAR(150) NOT NULL,
  organization VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,

  status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'rejected')),

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  approved_at TIMESTAMPTZ,

  CONSTRAINT recommendations_name_length
    CHECK (char_length(trim(name)) BETWEEN 2 AND 100),

  CONSTRAINT recommendations_email_length
    CHECK (char_length(trim(email)) BETWEEN 5 AND 255),

  CONSTRAINT recommendations_position_length
    CHECK (char_length(trim(position)) BETWEEN 2 AND 150),

  CONSTRAINT recommendations_organization_length
    CHECK (char_length(trim(organization)) BETWEEN 2 AND 150),

  CONSTRAINT recommendations_message_length
    CHECK (char_length(trim(message)) BETWEEN 20 AND 2000)
);

-- Indexes for public listing and dashboard moderation.
CREATE INDEX IF NOT EXISTS recommendations_status_created_at_idx
ON public.recommendations (status, created_at DESC);

-- Enable Row Level Security.
ALTER TABLE public.recommendations ENABLE ROW LEVEL SECURITY;

-- Remove broad default access.
REVOKE ALL ON TABLE public.recommendations FROM anon, authenticated;

-- Visitors can submit only the fields they provide.
-- They cannot set status, id, created_at, or approved_at.
GRANT INSERT (
  name,
  email,
  position,
  organization,
  message
)
ON public.recommendations TO anon, authenticated;

-- Visitors can read records, but RLS exposes only approved ones.
GRANT SELECT ON public.recommendations TO anon, authenticated;

-- Public visitors can submit recommendations.
CREATE POLICY "Public can submit pending recommendations"
ON public.recommendations
FOR INSERT
TO anon, authenticated
WITH CHECK (status = 'pending');

-- Public visitors can only view approved recommendations.
CREATE POLICY "Public can view approved recommendations"
ON public.recommendations
FOR SELECT
TO anon, authenticated
USING (status = 'approved');

-- No public UPDATE or DELETE policies are created.
