"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useLanguage } from "@/components/language-provider";
import { campNames } from "@/lib/camps";

const campTranslationKeys = {
  "General Health Checkup": "general",
  "Eye Checkup Camp": "eye",
  "Blood Donation Camp": "blood",
  "Doctor Consultation": "doctor",
  "Free Health Screening": "screening",
  "Dermatology Care": "skin",
  "Dental Care": "dental",
  "Women's Care": "women",
  "Yoga and Mindfulness": "yoga",
} as const;

export function RegisterForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      full_name: formData.get("full_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      age: formData.get("age"),
      gender: formData.get("gender"),
      camp_name: formData.get("camp_name"),
    };

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { access_token?: string; error?: string };
      if (!response.ok || !result.access_token) {
        setError(result.error || "Registration could not be completed. Please try again.");
        return;
      }
      router.push(`/registration-slip/${result.access_token}`);
    } catch {
      setError("The server could not be reached. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="form-shell">
        <h1>{t("patientRegistration")}</h1>
        <p className="form-intro">{t("formIntro")}</p>
        {error && <p className="alert" role="alert">{error}</p>}
        <form onSubmit={submitRegistration}>
          <div className="field">
            <label htmlFor="full_name">{t("fullName")}</label>
            <input autoComplete="name" id="full_name" maxLength={60} minLength={3} name="full_name" required />
          </div>
          <div className="field">
            <label htmlFor="email">{t("email")}</label>
            <input autoComplete="email" id="email" maxLength={100} name="email" required type="email" />
          </div>
          <div className="field">
            <label htmlFor="phone">{t("phone")}</label>
            <input autoComplete="tel-national" id="phone" inputMode="numeric" maxLength={10} name="phone" pattern="[6-9][0-9]{9}" required />
          </div>
          <div className="field">
            <label htmlFor="age">{t("age")}</label>
            <input id="age" max={120} min={1} name="age" required type="number" />
          </div>
          <div className="field">
            <label htmlFor="gender">{t("gender")}</label>
            <select defaultValue="" id="gender" name="gender" required>
              <option disabled value="">{t("chooseGender")}</option>
              <option value="Male">{t("male")}</option>
              <option value="Female">{t("female")}</option>
              <option value="Other">{t("other")}</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="camp_name">{t("chooseCamp")}</label>
            <select defaultValue="" id="camp_name" name="camp_name" required>
              <option disabled value="">{t("chooseCamp")}</option>
              {campNames.map((camp) => (
                <option key={camp} value={camp}>{t(campTranslationKeys[camp])}</option>
              ))}
            </select>
          </div>
          <button className="button" disabled={submitting} type="submit">
            {submitting ? t("submitting") : t("submit")}
          </button>
        </form>
      </main>
      <SiteFooter />
    </>
  );
}
