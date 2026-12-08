# Takhleeq Studio — Freemium product model

**Decision: Freemium.** The AI Notes Visualizer is a signature feature and stays in the Free plan. The free workspace should be genuinely useful; Plus adds convenience, capacity and premium customization rather than locking the app's defining feature.

## Free plan
- Local projects, tasks, due dates and progress tracking.
- Basic idea-planning templates.
- **Notes Visualizer (Free):** create mind maps, summaries and flashcards locally. This is a text utility today, not an AI-powered service.
- Basic notes organizer.
- Portfolio preview and print/export.
- Local workspace backup and restore.
- No payment method required.

## Plus plan (proposed; only after services are implemented)
- Cloud sync across devices.
- Larger private evidence storage and higher file limits.
- Premium portfolio themes and advanced export customization.
- Advanced project-management conveniences and collaboration features, if built.
- Optional AI tools or higher AI usage allowances may be considered later, only after a secure AI service is actually deployed. The Notes Visualizer remains Free.
- Clear, published usage limits; no misleading "unlimited" claims.

## Notes Visualizer access promise
- Mind maps, summaries and flashcards remain available to Free users.
- The current local Notes Visualizer has no AI provider quota. If an AI-powered enhancement is added later, show any fair-use allowance before use.
- Do not require a paid subscription for the core Notes Visualizer.
- Clearly distinguish local formatting from any future AI-generated content; label AI output only if a real AI integration is shipped.
- If a future AI service is unavailable, explain the issue and keep the current local Notes Visualizer available.

## Product principles
1. Users can always export or delete their own data without paying.
2. Never advertise AI, cloud sync or Urdu support until shipped and tested.
3. Show limits before AI or paid actions; never surprise-charge.
4. Keep files private by default; sharing must be explicit and revocable.
5. Explain cancellation and what happens to cloud data after cancellation.
6. Avoid manipulative countdowns, dark patterns and misleading claims.

## Technical requirements before paid launch
- Authentication and per-user authorization.
- Server-side subscription entitlement checks; do not rely on front-end-only feature flags.
- Payment provider integration through a server-side backend; never store card details in this app.
- Verified payment webhooks, idempotency, refunds, cancellation and receipt handling.
- AI provider proxy with per-user quotas, rate limits, budget alerts and abuse controls.
- Cloud storage quotas, secure upload validation, backups and deletion workflow.
- Reviewed terms, privacy notice, support contact and incident-response process.
- End-to-end tests for upgrade, failed payment, renewal, cancellation, refund and account deletion.

## Pricing approach
Do not publish prices yet. First measure AI and storage costs, select a payment provider available in the intended launch market, and test demand. Then set transparent monthly and annual prices, currency display, tax treatment, renewal terms and refund policy.

## Launch sequence
1. Finish and QA the free local-first workspace and free AI Notes Visualizer.
2. Deploy a private beta and collect feedback.
3. Add secure accounts and cloud sync as Plus convenience features.
4. Add AI services with visible fair-use limits and cost monitoring.
5. Add payments only after legal/provider review and end-to-end billing tests.
6. Publish the Plus plan and support process.

## Current implementation status
This document records the product decision. It does **not** mean AI, accounts, cloud sync or payments are live in the browser app. The AI backend starter is in the repository but requires the owner's Supabase project and server-side provider configuration before it can run.
