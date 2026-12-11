# Running Smart Health Camp with Supabase

Supabase provides the PostgreSQL database used by the Spring Boot application. The local website runs at `http://localhost:8080`.

The application no longer uses an embedded/local database. Configure these environment variables for local runs and deployments:

| Variable | Value |
| --- | --- |
| `SUPABASE_DB_URL` | `jdbc:postgresql://<host>:<port>/<database>?sslmode=require` from the Supabase database connection settings |
| `SUPABASE_DB_USERNAME` | The username shown for that connection method |
| `SUPABASE_DB_PASSWORD` | The database password from Supabase |

Use Supabase's **Session pooler** connection details when the host running the app does not support IPv6 (common with hosted services). Keep credentials out of source control. The schema migration is in `supabase/migrations`; the application validates the schema at startup rather than modifying the database automatically.

To deploy on Render, connect the repository as a Blueprint using `render.yaml`, then set the three `SUPABASE_DB_*` variables in the service's **Environment** settings. The admin username is `admin`; Render generates `ADMIN_PASSWORD`. For local admin access, set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in the environment. Admin login is unavailable when these values are missing.

The old local H2 database files, if present, are not used or deleted. Existing data in those files is not copied automatically; migrate any registrations you need before relying on Supabase.
