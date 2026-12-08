# Takhleeq Studio

**Turn Ideas Into Real Projects.**

Takhleeq Studio is a responsive project workspace with a warm cream, beige and brown interface.

## Live app

https://fh984302-alt.github.io/takhleeq-studio/

## Available features

- Dashboard and project overview
- Create, edit and delete projects
- Add, edit, complete and remove tasks
- Task progress and due-date timeline
- Idea Lab with local project-planning templates (not AI-generated)
- Free Notes Visualizer with local summaries, mind-map-style nodes and flashcards
- Portfolio view for completed projects with print / Save as PDF
- Evidence Vault for small files (1 MB per file; 4 MB total)
- Workspace backup export and import
- Responsive layout, keyboard focus support and installable PWA shell
- English/Urdu navigation and core interface labels
- Ask Takhleeq chat interface and Supabase integration scaffold

## Data and privacy

Projects, tasks, notes and evidence are currently stored in the browser on the device. They do not automatically sync between devices. Export backups regularly and keep them private. Browser storage may be cleared by the browser or device.

See [Privacy information](privacy.html).

## Ask Takhleeq status

The chat interface and secure server-side integration code are in the repository, but **live AI answers are not active yet**. Activation requires an owner-managed Supabase project, public project URL and publishable key in `cloud-config.js`, deployment of the Edge Function, and an OpenAI API key stored as a Supabase server secret. Never place a private API key in frontend code or share it in chat.

See [Ask Takhleeq setup instructions](docs/AI-INTEGRATION.md).

## Current project status

This is a public prototype, not yet a production-ready commercial service. Login/cloud sync require backend configuration. Payments, public project sharing, Android APK/AAB packaging, complete Urdu translation, and full production security/privacy review are not included. The Notes Visualizer remains free and works locally without AI credentials.

See [Commercial readiness](docs/COMMERCIAL-READINESS.md), [Security](SECURITY.md), and [draft Terms of Use](TERMS.html).

## Run locally

Open `index.html` in a modern browser. For PWA install/offline features, serve the folder over localhost or HTTPS.

## Checks

With Node.js installed, run:

```bash
node tests/smoke-check.js
```

These static checks inspect expected source files and features; they are not a substitute for browser and device testing.
