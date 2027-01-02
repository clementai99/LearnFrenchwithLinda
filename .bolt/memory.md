# Project memory

## Product intent & audience

- Landing page for an online beginner French language training programme; target audience is beginner learners.
- Primary conversion path: single-button registration → save to Supabase → auto-open secure WhatsApp group after server-side verification.
- Page sections: hero, course details, FAQ, pricing, registration; all on one landing page — no thank-you page or redirect.
- Must be mobile-responsive and production-worthy.

## Brand personality & voice

- Friendly, encouraging tone suited to language learners; clear, persuasive around pricing and enrollment.

## Visual design & UX direction

- Vite + React, Tailwind CSS, lucide-react icons; no external UI/icon theme packages.
- One-button registration UX: the form has a single green "REGISTER & JOIN WHATSAPP GROUP" button (with WhatsApp icon) matching the page's existing green styling; the old two-step dark "COMPLETE REGISTRATION" button was removed.
- On tap: validate → save → automatically open the WhatsApp group in a new tab. Success card remains as a fallback with a join button if the auto-open is blocked (popup blockers).
- Mobile reliability pattern: open the browser tab at the moment of the tap (the only moment browsers permit it), then navigate it to the group link once the DB confirms; close the tab and show a friendly on-form error if registration fails — visitor stays on the page.
- Stale-closure guard: submit flow reads submission state via refs, not closure variables, so the auto-open isn't wrongly blocked.
- Graceful degradation: page renders fully when backend config is missing; registration errors surface as friendly, specific messages (duplicate email → "already registered" notice with recovery — re-enter email + phone to regain group access). Missing deployment config shows an explicit visible config error, not a generic failure.
- Submit buttons must never get stuck in a loading state — always reset, including early-return error paths.

## Decisions, constraints & rationale

- Supabase client is resilient: no connection attempt at import time; failures deferred to submit time. An earlier bug where early returns skipped button-state reset is fixed.
- Supabase credentials live in `.env` as `VITE_*` vars — never hardcode or commit. Registrations table and security rules exist in the live database.
- WhatsApp group invite link is stored only in a secure server-side vault (confirmed to hold the current correct link); released solely after server-side verification of a valid registration; never in client code — verified no WhatsApp URL or outdated links exist in app code.
- Unique-email rule is intentional; duplicate errors are friendly and offer recovery.
- Open registration form (no sign-in) and hidden/non-readable table are expected design: data access flows only through validated server functions.
- One-button flow verified end to end with a temporary test registration (record saved, link released, test row removed).
- Deployed Netlify bundle previously lacked `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY`; these must exist in Netlify's build environment, with "clear cache and deploy" for new changes to go live. No frontend-only fix can substitute.
- Transient dev-server resolve errors on first boot can appear; verify current file state before "fixing".
- Live-site testing must be done by the user (environment can't reach the live URL); a fresh-email test should confirm the record lands in the DB and the WhatsApp link auto-opens.

## Open questions & assumptions

- Await user confirmation of a fresh-email test in preview and on the live site after the new deployment (env vars present, cache cleared).
- Confirm whether the auto-open WhatsApp flow behaves reliably on real mobile devices (popup/tab handling) once live.
- Confirm whether the WhatsApp verification flow needs further UX polish once live.