# AI integration plan

**Status: not connected.** The current browser app uses local starter logic for idea plans and note formatting. It does not call an AI model.

## Intended architecture
1. Browser sends a user-approved prompt to a private backend endpoint.
2. Backend authenticates/rate-limits the request and validates input size.
3. Backend reads the provider key from a server-side environment secret.
4. Backend calls the selected AI provider and returns a bounded response.
5. The interface displays the result and lets the user choose whether to save it.

## Security requirements
- Never put an AI provider secret in `index.html`, a public JavaScript file, Git history, or a mobile app bundle.
- Configure secrets in the hosting provider's server-side environment settings.
- Add authentication, rate limits, request-size limits, abuse monitoring and a clear privacy notice before enabling public access.
- Do not send private notes or uploaded evidence to an AI provider without clear user action and disclosure.

## Required configuration (server only)
- `AI_PROVIDER`
- `AI_API_KEY`
- `AI_MODEL`

These are documentation placeholders, not working credentials. A draft Supabase Edge Function scaffold exists in the repository, but no AI endpoint is configured, deployed or connected to the public app.