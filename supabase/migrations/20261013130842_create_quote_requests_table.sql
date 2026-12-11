/*
# Create quote_requests table for Kiran Plastic Moulding website

1. New Tables
- `quote_requests`: Stores quotation form submissions from website visitors.
  - `id` (uuid, primary key)
  - `name` (text, not null) — visitor's full name
  - `company` (text, nullable) — visitor's company name
  - `email` (text, not null) — visitor's email address
  - `phone` (text, not null) — visitor's phone number
  - `service` (text, nullable) — which service they're interested in
  - `message` (text, nullable) — details of their enquiry
  - `status` (text, default 'new') — tracking status for internal use
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `quote_requests`.
- Allow anon + authenticated INSERT (public can submit quote requests without signing in).
- No SELECT/UPDATE/DELETE for anon — only the site owner (via Supabase dashboard) can view/manage submissions.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  email text NOT NULL,
  phone text NOT NULL,
  service text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_quote_requests" ON quote_requests;
CREATE POLICY "anon_insert_quote_requests"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
