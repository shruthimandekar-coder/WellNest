# WellNest deployment: Vercel + Supabase

The website is a Next.js application hosted on Vercel. Supabase provides PostgreSQL storage; private database operations run on the server and use the service-role key. Do not add a service-role key, admin password, or session secret to client-side code or commit them to Git.

## Local development

1. Install Node.js 20.9 or later.
2. Copy `.env.example` to `.env.local`.
3. Fill in the Supabase project URL, publishable key, service-role key, admin password, and `SESSION_SECRET`. The username field on the admin login accepts any non-empty value; it is not an authentication credential. The session secret must be a random value of at least 32 characters and signs both admin and patient portal sessions. Keep `.env.local` private; it is ignored by Git.
4. Enable Supabase Auth email/password sign-in. Patient accounts are created and confirmed server-side; account creation does not send a confirmation email.
5. Apply the SQL files in `supabase/migrations` to your Supabase project, in timestamp order. If the `register` table already exists, the `20261211180843_enable_public_registrations.sql` migration adds validation constraints and the anonymous-registration insert policy. The patient portal also needs `20261213100000_add_patient_portal_registration_ownership.sql`.
6. Install dependencies and run the local server:

   ```sh
   npm install
   npm run dev
   ```

   Open `http://localhost:3000`.

The `register` table has row-level security enabled. Anonymous users can submit a validated registration but cannot read or modify registrations. Private lookup and admin operations use `SUPABASE_SERVICE_ROLE_KEY` only in server routes and server components.

## Patient portal

Patients create an email/password account at `/portal/signup` and are signed in immediately; returning patients use `/portal/login`. Supabase Auth stores credentials; WellNest keeps the authenticated patient ID in a separate, HTTP-only server session cookie. Signup never overwrites an existing account's password. If an account left unconfirmed by an earlier version occupies an email, an administrator must resolve that account in Supabase Auth before the patient can sign up again. A patient must link a camp registration using the private UUID from that registration slip. Registrations are deliberately not assigned to accounts by email alone, and each registration can only be claimed once. Keep registration-slip URLs private.

The portal currently supports camp registration details, account profile updates, and password changes. The existing database does not contain appointment dates, medical records, medication, lab result, billing, or inbox data, so those sections show clear unavailable states rather than fabricated records.

## Deploy to Vercel

1. Push this repository to GitHub and import it in Vercel. Vercel detects the Next.js app from `package.json`; use the repository root as the project root.
2. Add the following Project Environment Variables in Vercel for Preview and Production:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (a Supabase publishable key; the legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` is also supported)
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only secret)
   - `ADMIN_PASSWORD`
   - `SESSION_SECRET` (at least 32 random characters)
3. Enable Supabase Auth email/password sign-in.
4. Apply the Supabase migrations and redeploy after setting environment variables.

Admin login is available at `/admin`. The dashboard supports registration search, status updates, details, and deletion. The patient portal is available at `/portal/login`. Registration slips use an unguessable UUID in their URL; anyone with that link can view the associated slip, so treat it as private.
