/*
# Friendly duplicate-email handling and registration recovery

1. Functions changed
- `register_french_course_student` — now checks for an existing registration
  with the same email (case-insensitive) BEFORE inserting and raises a clean
  'duplicate_email' exception. Previously the database's unique index raised a
  raw duplicate-key error that the frontend could not map to a friendly
  message, so re-registering with an existing email showed a generic failure.
- New `recover_french_course_access(p_email, p_phone)` — for visitors who are
  already registered but lost their access token (new browser session,
  cleared storage). Verifies that BOTH the email and the phone number match an
  existing registration, then issues a fresh single-use access token (hashed
  as before) and resets its claim state. Returns the token plaintext once.
  A wrong email or wrong phone returns the same generic 'not_found' error,
  revealing nothing about which detail matched.

2. Security
- New function is SECURITY DEFINER with a fixed search_path, revoked from
  PUBLIC, granted to anon and authenticated (the public form has no sign-in).
  Matching requires both email and phone, so a caller cannot unlock access
  with an email address alone.
- RLS on french_course_registrations remains enabled with no policies —
  registration rows stay fully private, readable only through these functions.

3. Notes
- The unique index on lower(email) stays in place as a concurrency backstop
  against simultaneous identical submissions.
*/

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

  IF EXISTS (
    SELECT 1 FROM french_course_registrations
    WHERE lower(email) = v_email_trimmed
  ) THEN
    RAISE EXCEPTION 'duplicate_email';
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

CREATE OR REPLACE FUNCTION recover_french_course_access(
  p_email text,
  p_phone_number text
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_email text := lower(trim(coalesce(p_email, '')));
  v_phone_digits text := regexp_replace(trim(coalesce(p_phone_number, '')), '[^0-9]', '', 'g');
  v_registration french_course_registrations%ROWTYPE;
  v_token text;
BEGIN
  IF v_email !~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' THEN
    RAISE EXCEPTION 'not_found';
  END IF;

  IF v_phone_digits IN ('', '0') THEN
    RAISE EXCEPTION 'not_found';
  END IF;

  SELECT * INTO v_registration
  FROM french_course_registrations
  WHERE lower(email) = v_email
  LIMIT 1;

  IF v_registration.id IS NULL
     OR regexp_replace(v_registration.phone_number, '[^0-9]', '', 'g') <> v_phone_digits THEN
    RAISE EXCEPTION 'not_found';
  END IF;

  v_token := encode(gen_random_bytes(32), 'hex');

  UPDATE french_course_registrations
  SET access_token_hash = encode(sha256(convert_to(v_token, 'utf8')), 'hex'),
      access_token_used = false,
      access_token_attempts = 0
  WHERE id = v_registration.id;

  RETURN v_token;
END;
$$;

REVOKE ALL ON FUNCTION register_french_course_student(text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION register_french_course_student(text, text, text) TO anon, authenticated;
REVOKE ALL ON FUNCTION recover_french_course_access(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION recover_french_course_access(text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION register_french_course_student(text, text, text), recover_french_course_access(text, text) TO service_role;