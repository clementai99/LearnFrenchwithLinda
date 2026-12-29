/*
# Store WhatsApp group URL in Vault and read it from the claim function

1. Changes
- Adds the official WhatsApp group invitation URL to the Supabase Vault
  (vault.decrypted_secrets), a schema not exposed through the Data API and not
  readable by anon/authenticated roles.
- Replaces `claim_whatsapp_group_access` so it reads the URL from the Vault
  instead of the (unavailable) custom database setting `app.whatsapp_group_url`.
  Logic is otherwise unchanged: atomic single-use token claim, attempt cap,
  generic error on failure.

2. Security
- The group URL is stored server-side only. It is never shipped in the JS
  bundle, page source, or any client-accessible location. Only the
  SECURITY DEFINER claim function reads it, and only after a valid,
  previously-unused access token is presented.

3. Notes
- If the Vault entry is missing the function raises 'config_missing' so the
  failure is diagnosable without leaking the URL.
*/

CREATE OR REPLACE FUNCTION claim_whatsapp_group_access(p_token text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, vault
AS $$
DECLARE
  v_token text := trim(coalesce(p_token, ''));
  v_registration_id uuid;
  v_group_url text;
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

  SELECT decrypted_secret INTO v_group_url
  FROM vault.decrypted_secrets
  WHERE name = 'whatsapp_group_url'
  LIMIT 1;

  IF v_group_url IS NULL OR v_group_url = '' THEN
    RAISE EXCEPTION 'config_missing';
  END IF;

  RETURN v_group_url;
END;
$$;

REVOKE ALL ON FUNCTION claim_whatsapp_group_access FROM PUBLIC;
GRANT EXECUTE ON FUNCTION claim_whatsapp_group_access(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION claim_whatsapp_group_access(text) TO service_role;