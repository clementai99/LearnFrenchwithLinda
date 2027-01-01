# Project memory

## Product intent & audience

- Landing page for an online beginner French language training programme; target audience is beginner learners.
- Primary conversion path: registration form → save to Supabase database → secure WhatsApp group unlock after server-side verification.
- Page sections: hero, course details, FAQ, pricing, registration; fully on the landing page — no thank-you page or redirect.
- Must be mobile-responsive and production-worthy.

## Brand personality & voice

- Friendly, encouraging tone suited to language learners; clear, persuasive around pricing and enrollment.

## Visual design & UX direction

- Vite + React, Tailwind CSS, lucide-react icons; no external UI/icon theme packages.
- Graceful degradation: page must render fully even when backend config is missing; registration errors surface as friendly, specific messages (e.g. duplicate email gets an "already registered" notice with a recovery option — re-enter email + phone to regain group access) instead of generic failure or crashes.

## Decisions, constraints & rationale

- Supabase client is resilient: no connection attempt at import time; failures deferred to submit time (earlier missing `VITE_SUPABASE_URL` crashed the app).
- Supabase credentials live in `.env` as `VITE_*` vars — never hardcode or commit. Registrations table and security rules exist in the live, working database.
- WhatsApp group invite link is stored only in a secure server-side vault; released solely after server-side verification of a valid registration; never in client code. Link was updated to the owner's new official group link and verified end to end (test row created, correct link released, test rows deleted).
- Duplicate-email handling is intentional UX: the unique-email rule is correct; errors are now friendly and offer recovery.
- Advisor/security warnings about the public registration form and hidden table are expected design, not defects: the form is intentionally open (no sign-in), and the table is intentionally not directly readable — data access flows only through three validated server functions.
- Transient dev-server resolve errors on first boot can appear; verify current file state before "fixing".
- Live Netlify deployment was serving older code; user was told to republish from Bolt (Publish → Update) to pick up duplicate handling, recovery flow, and crash prevention. Post-republish live-site testing must be done by the user (environment can't reach the live URL); a fresh-email test should confirm the record lands in the database.

## Open questions & assumptions

- Assume Supabase config is present at publish time so registration, verification, and WhatsApp unlock work end to end — confirm in project settings after publishing.
- Await user's live-site test result after republish to confirm the full chain on Netlify.
- Confirm whether the WhatsApp verification flow needs further UX polish once live.