"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export default function PatientAuthCallbackPage() {
  const router = useRouter();
  const started = useRef(false);
  const [error, setError] = useState("");

  const confirmAccount = useCallback(async () => {
    const hashParams = new URLSearchParams(window.location.hash.slice(1));
    const queryParams = new URLSearchParams(window.location.search);
    const accessToken = hashParams.get("access_token");
    const authError = hashParams.get("error_description") || queryParams.get("error_description");
    const authType = hashParams.get("type") || queryParams.get("type");

    window.history.replaceState(null, "", window.location.pathname);

    if (authError || !accessToken || authType !== "signup") {
      setError(authError || "This confirmation link is invalid or has expired. Request a new link and try again.");
      return;
    }

    try {
      const response = await fetch("/api/patient/confirm-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error || "Your account could not be confirmed. Request a new link and try again.");
        return;
      }
      router.replace("/portal");
      router.refresh();
    } catch {
      setError("The server could not be reached. Please request a new link and try again.");
    }
  }, [router]);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void confirmAccount();
  }, [confirmAccount]);

  return (
    <main className="patient-auth-shell">
      <Link className="patient-brand" href="/">WellNest</Link>
      <p className="portal-eyebrow">PATIENT PORTAL</p>
      <h1>{error ? "Confirmation link issue" : "Confirming your account"}</h1>
      {error ? (
        <>
          <p className="alert" role="alert">{error}</p>
          <Link className="button" href="/portal/login" style={{ width: "100%" }}>Go to sign in</Link>
        </>
      ) : (
        <p className="patient-auth-intro" role="status">
          Your email is confirmed. We’re signing you in and opening your patient dashboard.
        </p>
      )}
    </main>
  );
}
