"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function PatientAuthForm({
  mode,
  configured,
}: {
  mode: "login" | "signup";
  configured: boolean;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmationEmail, setConfirmationEmail] = useState("");
  const [resending, setResending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const body = mode === "signup"
      ? {
          fullName: formData.get("fullName"),
          email: formData.get("email"),
          password: formData.get("password"),
        }
      : {
          email: formData.get("email"),
          password: formData.get("password"),
        };

    try {
      const response = await fetch(`/api/patient/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json() as { error?: string; confirmationRequired?: boolean };
      if (!response.ok) {
        setError(result.error || "Your request could not be completed.");
        return;
      }

      if (result.confirmationRequired) {
        setConfirmationEmail(String(formData.get("email") || ""));
        setNotice("Check your email and open the confirmation link. It will sign you in and open your patient dashboard.");
        return;
      }

      router.replace("/portal");
      router.refresh();
    } catch {
      setError("The server could not be reached. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function resendConfirmation(email: string) {
    setError("");
    setNotice("");
    setResending(true);
    try {
      const response = await fetch("/api/patient/resend-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error || "A confirmation email could not be sent.");
        return;
      }
      setNotice("A new confirmation link has been sent. Check your email.");
    } catch {
      setError("The server could not be reached. Please try again.");
    } finally {
      setResending(false);
    }
  }

  async function resendFromForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("resendEmail") || "");
    await resendConfirmation(email);
    form.reset();
  }

  return (
    <main className="patient-auth-shell">
      <Link className="patient-brand" href="/">WellNest</Link>
      <p className="portal-eyebrow">PATIENT PORTAL</p>
      <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
      <p className="patient-auth-intro">
        {mode === "login"
          ? "Sign in to view the health camp registrations you have linked to your account."
          : "Create a secure account to manage your WellNest camp registrations."}
      </p>
      {error && <p className="alert" role="alert">{error}</p>}
      {notice && <p className="alert alert-success" role="status">{notice}</p>}
      {configured && mode === "signup" && confirmationEmail && (
        <button
          className="patient-resend-button"
          disabled={resending}
          onClick={() => void resendConfirmation(confirmationEmail)}
          type="button"
        >
          {resending ? "Sending..." : "Resend confirmation email"}
        </button>
      )}
      {configured && (
        <details className="patient-resend-details">
          <summary>Already signed up? Resend a confirmation link</summary>
          <form onSubmit={resendFromForm}>
            <label className="sr-only" htmlFor="resend-confirmation-email">Account email</label>
            <input
              autoComplete="email"
              id="resend-confirmation-email"
              maxLength={100}
              name="resendEmail"
              placeholder="Account email"
              required
              type="email"
            />
            <button className="button button-secondary" disabled={resending} type="submit">
              {resending ? "Sending..." : "Send confirmation link"}
            </button>
          </form>
        </details>
      )}
      {!configured ? (
        <p className="alert" role="alert">
          Patient accounts are not configured. Check the Supabase Auth and server environment settings.
        </p>
      ) : (
        <form onSubmit={submit}>
          {mode === "signup" && (
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input autoComplete="name" id="fullName" maxLength={60} minLength={3} name="fullName" required />
            </div>
          )}
          <div className="field">
            <label htmlFor="patient-email">Email</label>
            <input autoComplete="email" id="patient-email" maxLength={100} name="email" required type="email" />
          </div>
          <div className="field">
            <label htmlFor="patient-password">Password</label>
            <input
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              id="patient-password"
              maxLength={256}
              minLength={mode === "signup" ? 8 : 1}
              name="password"
              required
              type="password"
            />
            {mode === "signup" && <small>Use at least 8 characters.</small>}
          </div>
          <button className="button" disabled={submitting} style={{ width: "100%" }} type="submit">
            {submitting
              ? mode === "login" ? "Signing in..." : "Creating account..."
              : mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>
      )}
      <p className="patient-auth-switch">
        {mode === "login" ? "New to WellNest?" : "Already have an account?"}{" "}
        <Link href={mode === "login" ? "/portal/signup" : "/portal/login"}>
          {mode === "login" ? "Create an account" : "Sign in"}
        </Link>
      </p>
      <Link className="patient-back-link" href="/">Back to WellNest</Link>
    </main>
  );
}
