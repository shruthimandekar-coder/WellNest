# WellNest deployment: Vercel + Supabase

The website is a Next.js application hosted on Vercel. Supabase provides PostgreSQL storage; private database operations run on the server and use the service-role key. Do not add a service-role key, admin password, or session secret to client-side code or commit them to Git.

## Local development

1. Install Node.js 20.9 or later.
2. Copy `.env.example` to `.env.local`.
3. Fill in the Supabase project URL, publishable key, service-role key, and admin password. The username field accepts any non-empty value; it is not an authentication credential. Set `SESSION_SECRET` to a random value of at least 32 characters for signing the admin session cookie. Keep `.env.local` private; it is ignored by Git.
4. Apply the SQL files in `supabase/migrations` to your Supabase project, in timestamp order. If the `register` table already exists, the `20261211180843_enable_public_registrations.sql` migration adds validation constraints and the anonymous-registration insert policy.
5. Install dependencies and run the local server:

   ```sh
   npm install
   npm run dev
   ```

   Open `http://localhost:3000`.

The `register` table has row-level security enabled. Anonymous users can submit a validated registration but cannot read or modify registrations. Private lookup and admin operations use `SUPABASE_SERVICE_ROLE_KEY` only in server routes and server components.

## Deploy to Vercel

1. Push this repository to GitHub and import it in Vercel. Vercel detects the Next.js app from `package.json`; use the repository root as the project root.
2. Add the following Project Environment Variables in Vercel for Preview and Production:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (a Supabase publishable key; the legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` is also supported)
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only secret)
   - `ADMIN_PASSWORD`
   - `SESSION_SECRET` (at least 32 random characters)
3. Apply the Supabase migrations and redeploy after setting environment variables.

Admin login is available at `/admin`. The dashboard supports registration search, status updates, details, and deletion. Registration slips use an unguessable UUID in their URL; anyone with that link can view the associated slip, so treat it as private.
