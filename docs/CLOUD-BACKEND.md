# Accounts and cloud sync blueprint

**Status: not implemented.** Takhleeq Studio currently saves data in browser localStorage. This document describes the next backend milestone; it does not create accounts or cloud sync by itself.

## Required services
- A backend API with authenticated sessions.
- A database with per-user ownership checks.
- Private object storage for evidence uploads.
- Backup, deletion and account recovery workflows.

## Suggested initial data model
- `users(id, email, created_at)`
- `projects(id, user_id, name, description, priority, due_date, created_at, updated_at)`
- `tasks(id, project_id, title, is_done, position)`
- `project_notes(id, project_id, body, updated_at)`
- `evidence(id, project_id, owner_id, object_key, file_name, mime_type, size_bytes)`

## Must-have safeguards
- Enforce ownership on every read/write; never trust a client-supplied user ID.
- Validate file type and size; scan uploads where supported.
- Use private storage and short-lived download links.
- Provide export and account/data deletion.
- Use HTTPS, secure cookies or a well-reviewed token flow, rate limiting and database backups.

## Migration approach
Keep local mode working. Add an explicit sign-in/sync choice, explain what will be uploaded, then provide a tested migration and conflict-resolution flow.