# Commercial readiness — release checklist

**Current release: 0.9.0 prototype, publicly deployed. Not yet a finished commercial service.**

## Available in the repository
- Responsive single-page workspace and cream / beige / brown visual system.
- Local project/task tracking, progress, due-date timeline and portfolio print view.
- Local idea-plan template and text-based notes visualizer.
- Small local evidence attachments and workspace backup export/import.
- PWA manifest, service worker, icon and install prompt where supported.
- Privacy information page, security notes, smoke checks and GitHub Pages workflow.
- Supabase backend scaffolding: draft workspace schema, storage policies and an AI Edge Function example. These are not configured, deployed or active; there is no live login, cloud storage or AI service.

## Release blockers
- [ ] Browser/device QA, accessibility review and data-loss testing.
- [x] Enable and verify the public HTTPS prototype deployment on GitHub Pages.
- [ ] Select production hosting appropriate for a commercial service before accepting customers or payments.
- [ ] Create and configure a managed backend, authentication and per-user data isolation.
- [ ] Deploy cloud database, private file storage, backups, export and account deletion.
- [ ] Configure AI provider secrets server-side, deploy the AI endpoint, and test consent, quotas, budget controls and error handling.
- [ ] Keep **AI Notes Visualizer in the Free plan**: mind maps, summaries and flashcards must not be Plus-only. A transparent fair-use allowance is acceptable.
- [ ] Implement and test a complete Urdu translation rather than a placeholder.
- [ ] Build and test Android package; configure signing outside the repository.
- [ ] Configure support contact, domain, reviewed privacy/terms, retention and incident response.
- [ ] Implement the selected **freemium** model: useful free core workspace plus optional Plus convenience/capacity features.
- [ ] Implement server-verified subscription entitlements, billing webhooks, cancellation/refunds and receipts before charging users.
- [ ] Review payment-provider availability, legal, tax, consumer-protection and refund requirements in launch markets before collecting payments.

## Decisions and access needed
A production backend cannot be activated without the owner's provider project and private configuration. Hosting, AI and database credentials must be configured in provider secret settings. Never paste passwords, API keys, payment details or signing keys into chat or commit them to GitHub.

## Suggested next architecture
Static frontend + managed authentication/database + private object storage + server-side AI endpoint. Keep local mode working. The AI Notes Visualizer remains a Free feature with a visible fair-use allowance; Plus focuses on sync, storage, premium customization and other convenience features.