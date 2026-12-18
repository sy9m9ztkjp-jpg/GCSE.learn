# Switching on accounts and the school leaderboard

Dot.Learn works without this: progress is saved on each device. These steps
add accounts (username + password, no email collected), progress that follows
students between devices, and the school XP leaderboard.

1. Create a free project at https://supabase.com (region: London).
2. SQL Editor > New query: paste all of `schema.sql` and press Run.
3. Authentication > Sign In / Providers > Email: turn **off** "Confirm email".
   (Students sign up with a username; the app uses an internal address.)
4. Project Settings > API: copy the Project URL and the `anon` public key.
5. In Vercel > gcse-learn > Settings > Environment Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = the Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = the anon key
6. Redeploy (Deployments > ... > Redeploy).

Privacy: usernames are only shown to students at the same school; the public
board shows school names and XP totals only. You'll need a privacy notice
before launch, as most users are under 18 (UK GDPR and the ICO Children's Code).
