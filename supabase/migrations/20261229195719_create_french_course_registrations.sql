/*
# Create french_course_registrations with secure registration + group access

1. New Tables
- `french_course_registrations`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `full_name` (text, not null) — student's full name from the registration form
  - `email` (text, not null, unique via lower(email) index for duplicate prevention)
  - `phone_number` (text, not null)
  - `created_at` (timestamptz, default now())
  - `registration_status` (text, not null, default 'registered')
  - `access_token_hash` (text, nullable) — sha256 hex of the visitor's access token
  - `access_token_used` (boolean, default false) — set when the token is redeemed
  - `access_token_attempts` (integer, default 0) — claim-attempt counter per registration

2. New Functions (SECURITY DEFINER)
- `register_french_course_student(p_full_name, p_email, p_phone_number)` —
  validates and normalises input server-side (length, email shape, phone digits),
  inserts the registration row, and returns a single-use access token (random
  32-byte hex) plus the registration id. The token is stored hashed (sha256, via
  extensions.pgcrypto) so the plaintext token never lives in the database.
- `claim_whatsapp_group_access(p_token)` —
  atomically verifies a token, marks it used, and returns the official WhatsApp
  group invitation URL read from the `app.whatsapp_group_url` database setting
  (configured out-of-band, not in any client-accessible file). The claim and the
  used-marking happen in the same UPDATE ... RETURNING statement, so a token can
  never be redeemed twice. Attempts are capped at 10 per token.

3. Security
- RLS enabled on `french_course_registrations`. NO policies are created, so no
  anon or authenticated role can read or write any row through the Data API —
  registration records are fully private. All access flows through the two
  SECURITY DEFINER functions above.
- EXECUTE on the registration function granted to anon (public form) and
  authenticated; EXECUTE on the claim function likewise; both revoked from
  PUBLIC. service_role retains EXECUTE for administration.
- Unique index on lower(email) prevents duplicate registrations at the database
  level.

4. Notes
- `app.whatsapp_group_url` is set out-of-band (execute_sql, privileged) and is
  not readable by anon/authenticated roles; only this SECURITY DEFINER function
  reads it. The URL never ships in the JS bundle, page source, or attributes.
- The access token plaintext is returned once to the visitor's browser and kept
  in sessionStorage only.
*/

CREATE TABLE IF NOT EXISTS french_course_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone_number text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  registration_status text NOT NULL DEFAULT 'registered',
  access_token_hash text,
  access_token_used boolean NOT NULL DEFAULT false,
  access_token_attempts integer NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX IF NOT EXISTS french_course_registrations_email_lower_key
  ON french_course_registrations (lower(email));

ALTER TABLE french_course_registrations ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION register_french_course_student(
  p_full_name text,
  p_email text,
  p_phone_number text
)
RETURNS TABLE (registration_id uuid, access_token text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_name_trimmed text := trim(coalesce(p_full_name, ''));
  v_email_trimmed text := lower(trim(coalesce(p_email, '')));
  v_phone_trimmed text := trim(coalesce(p_phone_number, ''));
  v_token text;
  v_registration_id uuid;
BEGIN
  IF length(v_name_trimmed) < 2 OR length(v_name_trimmed) > 100 THEN
    RAISE EXCEPTION 'invalid_name';
  END IF;

  IF v_email_trimmed !~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
     OR length(v_email_trimmed) > 254 THEN
    RAISE EXCEPTION 'invalid_email';
  END IF;

  IF v_phone_trimmed !~ '^[0-9+()\- .]{7,20}$'
     OR regexp_replace(v_phone_trimmed, '[^0-9]', '', 'g') IN ('', '0') THEN
    RAISE EXCEPTION 'invalid_phone';
  END IF;

  INSERT INTO french_course_registrations (full_name, email, phone_number)
  VALUES (v_name_trimmed, v_email_trimmed, v_phone_trimmed)
  RETURNING id INTO v_registration_id;

  v_token := encode(gen_random_bytes(32), 'hex');

  UPDATE french_course_registrations
  SET access_token_hash = encode(sha256(convert_to(v_token, 'utf8')), 'hex')
  WHERE id = v_registration_id;

  RETURN QUERY SELECT v_registration_id, v_token;
END;
$$;

CREATE OR REPLACE FUNCTION claim_whatsapp_group_access(p_token text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_token text := trim(coalesce(p_token, ''));
  v_registration_id uuid;
BEGIN
  IF v_token IS NULL OR v_token !~ '^[0-9a-f]{64}$' THEN
    RAISE EXCEPTION 'invalid_token';
  END IF;

  UPDATE french_course_registrations
  SET access_token_used = true,
      access_token_attempts = access_token_attempts + 1
  WHERE access_token_hash = encode(sha256(convert_to(v_token, 'utf8')), 'hex')
    AND access_token_used = false
    AND access_token_attempts < 10
  RETURNING id INTO v_registration_id;

  IF v_registration_id IS NULL THEN
    RAISE EXCEPTION 'invalid_token';
  END IF;

  RETURN current_setting('app.whatsapp_group_url', true);
END;
$$;

REVOKE ALL ON FUNCTION register_french_course_student(text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION register_french_course_student(text, text, text) TO anon, authenticated;
REVOKE ALL ON FUNCTION claim_whatsapp_group_access FROM PUBLIC;
GRANT EXECUTE ON FUNCTION claim_whatsapp_group_access(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION register_french_course_student(text, text, text), claim_whatsapp_group_access(text) TO service_role;