# Deploying Smart Health Camp on Render

The local website runs at `http://localhost:8080`. To get a public `onrender.com` URL:

1. Push the `smart-health-camp` project folder to a GitHub repository.
2. Sign in to [Render](https://dashboard.render.com/).
3. Choose **New > Blueprint**, connect the repository, and select `render.yaml`.
4. Review and apply the blueprint. Render builds the Docker image, creates the PostgreSQL database, and generates the admin password.
5. When the web service deploys successfully, open its `onrender.com` URL from the Render dashboard and share that URL.

The production profile connects to Render PostgreSQL; local development continues using the file-backed H2 database. The admin username is `admin`. Find the generated `ADMIN_PASSWORD` in the web service's **Environment** settings and change it there if needed; do not put production credentials in source files.

Render's free web services sleep after inactivity and can take about a minute to wake when opened. Free Render PostgreSQL databases expire after 30 days, so choose a paid database plan or another persistent PostgreSQL provider if registrations must be retained longer.
