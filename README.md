# Takhleeq Studio

**Turn Ideas Into Real Projects.**

A responsive cream, beige and warm-brown project workspace.

## Included in this starter
- Dashboard and project overview
- Create projects; edit project details; delete projects with confirmation
- Add, edit, complete and remove project tasks
- Task-based progress indicators and due-date timeline
- Local Idea Lab starter plan (template-based, not AI)
- Notes Visualizer: mind-map-style nodes, flashcards and quick summary
- Portfolio view for completed projects with print / Save as PDF
- Evidence Vault for small files (1 MB per file; 4 MB aggregate cap) stored in this browser
- Workspace backup export and import
- Responsive desktop, tablet and mobile layout with keyboard focus support
- English/Urdu navigation and translated core interface labels
- PWA manifest, icon and service-worker offline shell

## Live website

The current prototype is published at [https://fh984302-alt.github.io/takhleeq-studio/](https://fh984302-alt.github.io/takhleeq-studio/).

## Run locally
Open `index.html` in a modern browser. For PWA install/offline features, serve the folder from localhost or HTTPS.

## Data and privacy
Projects, tasks, notes and evidence are stored in this browser's local storage. They do not sync between devices. Export a backup regularly and keep it private. Browser storage can be cleared by the browser or device.

See [Privacy information](privacy.html).

## Project status\nThis repository is an early-stage prototype, not yet a finished commercial service. See [Commercial readiness](docs/COMMERCIAL-READINESS.md), [Security](SECURITY.md), and [draft Terms of Use](TERMS.html).\n\n## Important limitations
- Idea Lab uses a local starter template; it is not connected to an AI model.
- Notes Visualizer formats pasted text locally; it does not generate AI diagrams.
- Login, cloud sync, public share links and server-side AI are not implemented.
- Urdu translation covers navigation and common interface labels; some generated content and messages remain English.
- Android APK/AAB has not been built.
- The prototype is deployed with GitHub Pages. This is a public prototype URL, not a commercial production service.

## Basic static checks
With Node.js installed, run:

```bash
node tests/smoke-check.js
```

These checks inspect expected source files and features; they are not a substitute for browser/device testing.
