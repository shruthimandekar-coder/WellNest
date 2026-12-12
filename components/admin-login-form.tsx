"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function AdminLoginForm({
  configured,
  initialError,
}: {
  configured: boolean;
  initialError: boolean;
}) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(initialError ? "Invalid username or password. Please try again." : "");
  const [submitting, setSubmitting] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
        }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error || "Login failed. Please try again.");
        return;
      }
      router.push("/admin/dashboard");
    } catch {
      setError("The server could not be reached. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="login-shell">
      <h1>Admin login</h1>
      <p className="form-intro">Smart Community Health Camp Management</p>
      {error && <p className="alert" role="alert">{error}</p>}
      {!configured ? (
        <p className="alert">
          Admin login is not configured. Set ADMIN_PASSWORD and a 32-character SESSION_SECRET.
        </p>
      ) : (
        <form action="/api/admin/login" method="post" onSubmit={login}>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input autoComplete="username" id="username" name="username" required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                autoComplete="current-password"
                id="password"
                name="password"
                required
                style={{ flex: 1, minWidth: 0 }}
                type={showPassword ? "text" : "password"}
              />
              <button
                className="button button-muted"
                onClick={() => setShowPassword((shown) => !shown)}
                type="button"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <button className="button" disabled={submitting} style={{ width: "100%" }} type="submit">
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      )}
      <Link className="button button-secondary" href="/" style={{ width: "100%", marginTop: 16 }}>
        Back to home
      </Link>
    </main>
  );
}
