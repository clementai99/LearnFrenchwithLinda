# Project memory

## Product intent & audience

- Landing page for an online beginner French language training programme; target audience is beginner learners.
- Primary conversion path: registration form → save to Supabase database → secure WhatsApp group unlock after server-side verification.
- Page sections: hero, course details, FAQ, pricing, registration; all on one landing page — no thank-you page or redirect.
- Must be mobile-responsive and production-worthy.

## Brand personality & voice

- Friendly, encouraging tone suited to language learners; clear, persuasive around pricing and enrollment.

## Visual design & UX direction

- Vite + React, Tailwind CSS, lucide-react icons; no external UI/icon theme packages.
- Graceful degradation: page must render fully when backend config is missing; registration errors surface as friendly, specific messages (e.g. duplicate email → "already registered" notice with a recovery option — re-enter email + phone to regain group access) instead of generic failure or crashes.
- Missing deployment configuration must show an explicit, visible config error rather than a generic registration failure.
- Submit buttons must never get stuck in a loading/PROCESSING state — always reset, including early-return error paths.

## Decisions, constraints & rationale

- Supabase client is resilient: no connection attempt at import time; failures deferred to submit time. A cleanup bug where early returns skipped button-state reset has been fixed.
- Supabase credentials live in `.env` as `VITE_*` vars — never hardcode or commit. Registrations table and security rules exist in the live, working database.
- WhatsApp group invite link is stored only in a secure server-side vault; released solely after server-side verification of a valid registration; never in client code.
- Duplicate-email handling is intentional UX: unique-email rule is correct; errors are friendly and offer recovery.
- Advisor/security warnings about the public registration form and hidden table are expected design, not defects: form is intentionally open (no sign-in); table is not directly readable — data access flows only through validated server functions.
- Live-site failure diagnosis: the deployed Netlify bundle was built without `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` (confirmed by inspecting the live bundle), so the frontend could not reach Supabase — not a table or permission issue. User must add these env vars in Netlify's build environment and redeploy; no frontend-only fix can resolve it.
- Transient dev-server resolve errors on first boot can appear; verify current file state before "fixing".
- Post-deploy live-site testing must be done by the user (environment can't reach the live URL); a fresh-email test should confirm the record lands in the database and the WhatsApp link is released.

## Open questions & assumptions

- Assume Supabase env vars will be added to Netlify and the site redeployed — confirm after redeploy.
- Await user's confirmation that the same error is gone after redeploy with correct env vars.
- Confirm whether the WhatsApp verification flow needs further UX polish once live.