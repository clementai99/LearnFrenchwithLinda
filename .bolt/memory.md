# Project memory

## Product intent & audience

- Landing page for an online beginner French language training programme; target audience is beginner learners.
- Primary conversion path: registration form → save to Supabase database → secure WhatsApp group unlock with a verification flow.
- Page sections: hero, course details, FAQ, pricing, registration.
- Must be mobile-responsive and production-worthy.

## Brand personality & voice

- Friendly, encouraging tone suited to language learners; clear and persuasive around pricing and enrollment (inferred).

## Visual design & UX direction

- Built with Vite + React, Tailwind CSS, lucide-react icons; no external UI/icon theme packages.
- Graceful degradation is a pattern to keep: page must render fully even when backend (Supabase) config is missing; registration shows a friendly error instead of crashing.

## Decisions, constraints & rationale

- Supabase client was made resilient: no connection attempt at import time, because missing/undefined `VITE_SUPABASE_URL` previously crashed the app (blank preview). Fixed by deferring failure to submit time.
- Supabase connection credentials live in `.env` as `VITE_*` client env vars; do not hardcode or commit them. The registrations table and security rules already exist in the live database.
- Path alias: `.bolt/prompt` covers global build/design instructions; follow it (no restatement here).
- Transient dev-server resolve errors (imports before files fully written) can appear on first boot; verify current file state before "fixing" such errors.

## Open questions & assumptions

- Assumption: Supabase config will be present at publish time so registration, WhatsApp unlock, and verification work end to end — confirm in Bolt project settings after publishing.
- Confirm WhatsApp group invite/unlock mechanism details and whether the verification flow needs further UX polish once backend is connected.