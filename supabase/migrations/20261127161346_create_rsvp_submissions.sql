/*
# Create rsvp_submissions table (single-tenant, no auth)

1. New Tables
- `rsvp_submissions`
- `id` (uuid, primary key)
- `guest_name` (text, not null) — full name of the respondent
- `phone` (text) — optional contact phone number
- `attending` (text, not null) — "yes" | "no" | "maybe"
- `guest_count` (int, default 1) — number of guests attending
- `message` (text) — optional personal message to the couple
- `created_at` (timestamptz) — submission timestamp
2. Security
- Enable RLS on `rsvp_submissions`.
- Grant INSERT + SELECT to `anon` + `authenticated` so the Data API can reach the table.
- INSERT policy: anyone (anon + authenticated) may submit an RSVP.
- SELECT policy: anyone may view RSVP submissions (public wedding guest list responses).
- No UPDATE or DELETE — submissions are immutable once sent.
3. Notes
- This is a single-tenant, no-auth app: no user_id column, no sign-in screen.
- Only INSERT and SELECT grants are given (no update/delete).
*/

CREATE TABLE IF NOT EXISTS rsvp_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  phone text,
  attending text NOT NULL CHECK (attending IN ('yes', 'no', 'maybe')),
  guest_count int NOT NULL DEFAULT 1 CHECK (guest_count >= 1 AND guest_count <= 20),
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE rsvp_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT, SELECT ON rsvp_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_rsvp" ON rsvp_submissions;
CREATE POLICY "anon_select_rsvp"
ON rsvp_submissions FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_rsvp" ON rsvp_submissions;
CREATE POLICY "anon_insert_rsvp"
ON rsvp_submissions FOR INSERT
TO anon, authenticated WITH CHECK (true);
