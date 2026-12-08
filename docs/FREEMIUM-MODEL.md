# Takhleeq Studio — Freemium product model

**Decision: Freemium.** Keep the core workspace useful at no cost. Paid features add convenience and advanced capabilities; they must never hold a user's own data hostage.

## Free plan (proposed)
- Local projects, tasks, due dates and progress tracking.
- Basic idea-planning templates and notes organizer.
- Portfolio preview and print/export.
- Local workspace backup and restore.
- No payment method required.

## Plus plan (proposed; only after services are implemented)
- AI-assisted idea-to-project plans.
- AI notes summaries, mind maps, flashcards and project transformations.
- Cloud sync across devices.
- Larger private evidence storage.
- Advanced portfolio themes and export options.
- Higher fair-use AI allowance, with clear usage limits.

## Product principles
1. Users can always export or delete their own data without paying.
2. Never advertise AI, cloud sync or Urdu support until shipped and tested.
3. Label AI-generated content and let users review it before saving.
4. Show limits before AI or paid actions; never surprise-charge.
5. Keep files private by default; sharing must be explicit and revocable.
6. Explain cancellation and what happens to cloud data after cancellation.
7. Avoid manipulative countdowns, dark patterns and misleading "unlimited" claims.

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
1. Finish and QA the free local-first experience.
2. Deploy a private beta and collect feedback.
3. Add secure accounts and cloud sync.
4. Add AI features with usage caps and cost monitoring.
5. Add payments only after legal/provider review and end-to-end billing tests.
6. Publish the Plus plan and support process.

## Current implementation status
This document records the chosen business model. It does **not** mean subscriptions, AI, accounts, cloud sync or payments are implemented. Those remain release blockers until the code and tests are delivered.
