# Addons For Bedrock

A React + Vite + TypeScript marketplace starter for Minecraft Bedrock addons, backed by Supabase Auth, Postgres and Storage.

## Included
- Responsive dark marketplace homepage, category navigation and addon explorer.
- Supabase email/password registration and login.
- Authenticated creator dashboard.
- Upload `.mcaddon`, `.mcpack`, `.mcworld`, `.zip` files and image thumbnails.
- Draft/published status, edit, replace file, delete and download statistics.
- Public addon details and actual signed-file downloads.
- SQL schema, RLS policies and storage bucket setup.

## 1. Create Supabase project
1. Create a project at https://supabase.com.
2. Open **SQL Editor** and run all of `supabase/schema.sql`.
3. In **Authentication → Providers → Email**, enable Email. For quick local testing you may turn off email confirmation; for a public site keep confirmation enabled and configure SMTP.
4. In **Project Settings → API**, copy the Project URL and publishable/anon key. Never put the `service_role` key in a browser app.

The SQL creates `profiles`, `addons`, `downloads`, two storage buckets and RLS policies. `addon-files` is private; downloads use short-lived signed URLs. `addon-thumbnails` is public so cards can display their images.

## 2. Run locally
```bash
npm install
cp .env.example .env
```
Edit `.env`:
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```
Then:
```bash
npm run dev
```
Open the local URL printed by Vite.

## 3. Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in https://vercel.com.
3. Framework preset: **Vite**. Build command: `npm run build`; output directory: `dist`.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Vercel Project → Settings → Environment Variables.
5. Deploy. In Supabase Authentication → URL Configuration, set the Site URL to your Vercel domain and add it to Redirect URLs.

## Important production notes
- The browser only receives the Supabase publishable/anon key; RLS is the security boundary. Do not add a service-role key to `.env` or frontend code.
- The initial implementation caps addon files at 100 MB and thumbnails at 5 MB. Supabase project plan limits still apply. For larger files, use resumable uploads and adjust bucket limits.
- Public users can only select published addon rows. A developer can select their own drafts. Only the owner can update/delete their rows and storage objects.
- Downloads are counted through a restricted RPC that increments only published addons. The file is stored privately and delivered using a 60-second signed URL.
- For stricter production abuse prevention, add rate limiting / bot protection to download counting and configure email confirmation / SMTP.
- Developer profile editing and avatar upload are not included in this first release; profile identity is created automatically at signup. Add them as a follow-up feature if required.
- The public listing currently loads published addons into the browser; for a very large catalogue, add pagination and server-side search.
