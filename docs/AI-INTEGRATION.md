# Ask Takhleeq — AI integration

**Frontend status: implemented. Live AI status: not configured.** The app now has an Ask Takhleeq chat screen, email sign-up/sign-in, session handling, and a protected request to the Supabase Edge Function. The public configuration file is intentionally blank. Until an owner configures Supabase and the server-side OpenAI key, the screen explains that live answers are unavailable.

## What the app includes
- Dedicated Ask Takhleeq navigation and chat interface
- Supabase email authentication
- Authenticated calls to the ai-assistant Edge Function
- Server-side OpenAI key only; never exposed in browser code
- Existing starter quota of 20 requests per user per UTC day
- Prompt length limit of 6,000 characters
- Clear setup/error states; no fake or simulated AI replies
- Notes Visualizer remains free and works locally without an AI account

## Owner setup required before live AI works
1. Create a Supabase project and run `supabase/schema.sql`.
2. Set the Supabase URL and publishable key in `cloud-config.js` (public values only).
3. Configure Supabase Auth email settings and allowed redirect URLs for the GitHub Pages site.
4. Set `OPENAI_API_KEY` as a Supabase Edge Function secret. Never put it in GitHub, `cloud-config.js`, `index.html`, or a mobile bundle.
5. Deploy `supabase/functions/ai-assistant` using the Supabase CLI.
6. Confirm the selected OpenAI API model is available to the account, then test sign-up, sign-in, quota handling and error states.

## Security and privacy notes
- The endpoint requires a valid Supabase user session and enforces a daily per-user quota through `consume_ai_quota()`.
- The browser sends a question only after the user presses Send. Uploaded evidence and stored project data are not automatically sent.
- Do not enter passwords, sensitive personal information or private records into chat.
- The current 20-request allowance is a starter control, not a complete production abuse-prevention system.
- Review privacy disclosures, retention, account deletion, email verification and abuse monitoring before public commercial launch.
- The function's CORS allowlist includes the production GitHub Pages origin and localhost development origins.

## Not included yet
- No Supabase project credentials or OpenAI API key are present in this repository.
- No live backend has been deployed or independently tested from the public site.
- No billing or paid AI usage is enabled.
