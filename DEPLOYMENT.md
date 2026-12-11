# Deploying Smart Health Camp on Render with Supabase

Render hosts the Spring Boot website, and Supabase provides its PostgreSQL database. The local website runs at `http://localhost:8080`.

1. Create a Supabase project and open its database connection settings.
2. Select the **Session pooler** connection details. Use its host, port, database name, username, and password. The Render deployment requires SSL.
3. Push the project to GitHub and connect it to Render as a Blueprint using `render.yaml`.
4. In the Render service's **Environment** settings, enter `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, and `DB_PASSWORD` from Supabase. These values are intentionally not stored in the repository.
5. Deploy the service and open its `onrender.com` URL from the Render dashboard.

The production Spring profile connects to Supabase PostgreSQL with SSL; local development uses a separate file-backed H2 database at `data/smart_health_camp_dev`. This avoids conflicting with older local database files. Set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` if you need to connect to a different local database.

The admin username is `admin`. Find the generated `ADMIN_PASSWORD` in the web service's **Environment** settings and change it there if needed; do not put production credentials in source files. For local admin access, set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in the environment before starting the app. Admin login is intentionally unavailable when these values are missing.

Changing databases does not copy existing registrations. Export and migrate any data you need from the old Render database before switching the service to Supabase. Also review Supabase's current plan limits and inactivity policies before relying on it for production data.

Render's free web services sleep after inactivity and can take about a minute to wake when opened. Changing the database provider does not remove this cold-start delay.
