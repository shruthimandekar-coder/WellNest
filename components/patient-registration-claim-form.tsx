"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function PatientRegistrationClaimForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function claim(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/patient/registrations/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: formData.get("accessToken") }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error || "This registration could not be linked.");
        return;
      }
      form.reset();
      setSuccess("Registration linked to your patient portal.");
      router.refresh();
    } catch {
      setError("The server could not be reached. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="portal-panel portal-claim-panel">
      <div>
        <span className="portal-eyebrow">ADD A BOOKING</span>
        <h2>Link a camp registration</h2>
        <p className="portal-muted">
          Enter the private token from your registration-slip URL. Only someone with that token can link the registration.
        </p>
      </div>
      <form className="portal-claim-form" onSubmit={claim}>
        <label className="sr-only" htmlFor="registration-access-token">Registration token</label>
        <input
          autoComplete="off"
          id="registration-access-token"
          maxLength={36}
          name="accessToken"
          pattern="[0-9a-fA-F-]{36}"
          placeholder="Registration token"
          required
        />
        <button className="button" disabled={submitting} type="submit">
          {submitting ? "Linking..." : "Link registration"}
        </button>
      </form>
      {error && <p className="alert" role="alert">{error}</p>}
      {success && <p className="alert alert-success" role="status">{success}</p>}
    </section>
  );
}
