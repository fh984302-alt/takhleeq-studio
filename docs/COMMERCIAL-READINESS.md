# Commercial readiness — release checklist

**Current release: 0.9.0 prototype. Not yet a finished commercial service.**

## Available in the repository
- Responsive single-page workspace and cream / beige / brown visual system.
- Local project/task tracking, progress, due-date timeline and portfolio print view.
- Local idea-plan template and text-based notes visualizer.
- Small local evidence attachments and workspace backup export/import.
- PWA manifest, service worker, icon and install prompt where supported.
- Privacy information page, security notes, smoke checks and GitHub Pages workflow.

## Release blockers
- [ ] Browser/device QA, accessibility review and data-loss testing.
- [ ] Enable and verify a public HTTPS deployment.
- [ ] Choose and implement a managed backend, authentication and per-user data isolation.
- [ ] Add cloud database, private file storage, backups, export and account deletion.
- [ ] Choose an AI provider; implement a server-side proxy, consent UI, quotas and abuse controls. Never expose provider keys in browser code.
- [ ] Implement and test a complete Urdu translation rather than a placeholder.
- [ ] Build and test Android package; configure signing outside the repository.
- [ ] Configure support contact, domain, reviewed privacy/terms, retention and incident response.
- [ ] Implement the selected **freemium** model: useful free core workspace plus an optional Plus tier.
- [ ] Implement server-verified subscription entitlements, billing webhooks, cancellation/refunds and receipts before charging users.
- [ ] Review payment-provider availability, legal, tax, consumer-protection and refund requirements in launch markets before collecting payments.

## Decisions and access needed
A production backend cannot be responsibly activated without the owner's choice of provider and creation of the relevant account. Hosting, AI and database credentials must be configured privately by the owner in the provider's secret settings. Never paste passwords, API keys, payment details or signing keys into chat or commit them to GitHub.

## Suggested next architecture
Static frontend + managed authentication/database + private object storage + server-side AI endpoint. Keep a usable local-only mode and make cloud/AI uploads explicit and user-controlled.