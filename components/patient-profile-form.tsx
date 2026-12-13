"use client";

import { useState, type FormEvent } from "react";

export function PatientProfileForm({
  email,
  fullName,
  phone,
}: {
  email: string;
  fullName: string;
  phone: string;
}) {
  const [profileError, setProfileError] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileError("");
    setProfileSaved(false);
    setSavingProfile(true);
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/patient/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          phone: formData.get("phone"),
        }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setProfileError(result.error || "Your profile could not be saved.");
        return;
      }
      setProfileSaved(true);
    } catch {
      setProfileError("The server could not be reached. Please try again.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordError("");
    setPasswordSaved(false);
    setSavingPassword(true);
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/patient/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: formData.get("currentPassword"),
          newPassword: formData.get("newPassword"),
        }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setPasswordError(result.error || "Your password could not be changed.");
        return;
      }
      form.reset();
      setPasswordSaved(true);
    } catch {
      setPasswordError("The server could not be reached. Please try again.");
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="portal-profile-grid">
      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><span className="portal-eyebrow">YOUR ACCOUNT</span><h2>Personal details</h2></div>
        </div>
        <form onSubmit={saveProfile}>
          <div className="field">
            <label htmlFor="profile-name">Full name</label>
            <input autoComplete="name" id="profile-name" maxLength={60} minLength={3} name="fullName" required defaultValue={fullName} />
          </div>
          <div className="field">
            <label htmlFor="profile-email">Email address</label>
            <input autoComplete="email" id="profile-email" name="email" readOnly value={email} />
            <small>Email changes are managed by your secure sign-in provider.</small>
          </div>
          <div className="field">
            <label htmlFor="profile-phone">Phone number</label>
            <input autoComplete="tel-national" id="profile-phone" inputMode="numeric" maxLength={10} name="phone" pattern="[6-9][0-9]{9}" placeholder="Optional 10-digit mobile number" defaultValue={phone} />
          </div>
          {profileError && <p className="alert" role="alert">{profileError}</p>}
          {profileSaved && <p className="alert alert-success" role="status">Your profile was saved.</p>}
          <button className="button" disabled={savingProfile} type="submit">
            {savingProfile ? "Saving..." : "Save profile"}
          </button>
        </form>
      </section>

      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><span className="portal-eyebrow">SECURITY</span><h2>Change password</h2></div>
        </div>
        <p className="portal-muted">Confirm your current password before choosing a new one.</p>
        <form onSubmit={changePassword}>
          <div className="field">
            <label htmlFor="current-password">Current password</label>
            <input autoComplete="current-password" id="current-password" maxLength={256} name="currentPassword" required type="password" />
          </div>
          <div className="field">
            <label htmlFor="new-password">New password</label>
            <input autoComplete="new-password" id="new-password" maxLength={72} minLength={8} name="newPassword" required type="password" />
            <small>Use at least 8 characters.</small>
          </div>
          {passwordError && <p className="alert" role="alert">{passwordError}</p>}
          {passwordSaved && <p className="alert alert-success" role="status">Your password was changed.</p>}
          <button className="button button-secondary" disabled={savingPassword} type="submit">
            {savingPassword ? "Updating..." : "Update password"}
          </button>
        </form>
      </section>
    </div>
  );
}
