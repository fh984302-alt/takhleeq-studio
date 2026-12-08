# Supabase setup (owner setup required)

This repository contains a backend starter, not a connected Supabase project. No database, account, AI provider, or cloud sync is active until an owner creates/configures a project and deploys the files.

## 1. Create a Supabase project
Create a project in the Supabase dashboard. Choose a region appropriate for your users. For account creation, billing or provider agreements, involve a parent/guardian as appropriate. Do not share passwords or secret keys in chat or commit them to GitHub.

## 2. Create the database
Open SQL Editor and run `supabase/schema.sql`. It creates a private per-user workspace table, row-level security policies, a daily AI quota counter and a private evidence bucket.

## 3. Configure the browser
Copy `cloud-config.example.js` to `cloud-config.js` and fill in only:
- Supabase Project URL
- Supabase publishable key (safe for browser only when RLS is enabled)

Never put a Supabase secret/service-role key in this file.

## 4. Deploy the AI function
Install the Supabase CLI, log in, link this folder to your project, set the server-side secret `OPENAI_API_KEY`, then deploy `ai-assistant`. Optionally set `OPENAI_MODEL`. The AI key belongs only in Supabase Function Secrets, never in browser code or Git.

The function requires a signed-in user, limits prompt length, and applies a 20-request daily allowance. The allowance is a starter control, not a complete production abuse-prevention system.

## 5. Important production work still required
- Review and test email confirmation, password reset and account deletion.
- Add server-side billing/entitlement checks before any Plus features or payments.
- Add robust AI budget limits, monitoring and stricter rate limiting.
- Add privacy/data retention review, support contact and legal review.
- Test sync conflict behavior, multi-device use, backups and storage cleanup.
- Complete browser, accessibility and Android testing.

No production secrets, project URL, credentials, or paid plan are included in this repository.
