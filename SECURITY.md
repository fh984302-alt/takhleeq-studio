# Security policy

## Current product status
Takhleeq Studio is an early-stage static web app. It does not currently provide user accounts, a server API, cloud storage, or a connected AI service. Project data and evidence are stored in browser storage on the user's device.

## Reporting a concern
Do not publish passwords, API keys, personal records, or private project backups in GitHub issues. For now, repository maintainers can review reports through a private channel associated with the repository owner; a dedicated security contact has not yet been configured.

## Before a public commercial launch
- Add a monitored security contact and incident-response process.
- Add server-side authentication and authorization before storing accounts or syncing data.
- Keep all provider secrets in server-side environment variables.
- Validate and limit uploads, requests, and user-generated content.
- Add dependency scanning, automated tests, backups, and a documented deletion process.
- Publish a reviewed privacy notice and terms appropriate to the launch jurisdictions.