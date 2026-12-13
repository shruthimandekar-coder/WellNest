"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import type { Registration } from "@/lib/registration";
import { useLanguage } from "@/components/language-provider";

function subscribeToLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getLocationSnapshot() {
  return window.location.href;
}

function getServerLocationSnapshot() {
  return "";
}

export function RegistrationSlip({ registration }: { registration: Registration }) {
  const { t } = useLanguage();
  const slipUrl = useSyncExternalStore(
    subscribeToLocation,
    getLocationSnapshot,
    getServerLocationSnapshot,
  );

  const message = [
    "WellNest Health Camp Registration",
    `${t("registrationId")}: ${registration.id}`,
    `${t("patientName")}: ${registration.full_name}`,
    `${t("healthCamp")}: ${registration.camp_name}`,
    `${t("status")}: ${registration.status}`,
    slipUrl,
  ].join("\n");

  return (
    <>
      <main className="slip-shell">
        <h1>WellNest</h1>
        <p>{t("registrationSlip")}</p>
        <p className="alert alert-success">{t("registrationSuccess")}</p>
        <div className="slip-details">
          <p><strong>{t("registrationId")}</strong><span>{registration.id}</span></p>
          <p><strong>{t("patientName")}</strong><span>{registration.full_name}</span></p>
          <p><strong>{t("email")}</strong><span>{registration.email}</span></p>
          <p><strong>{t("phone")}</strong><span>{registration.phone}</span></p>
          <p><strong>{t("age")}</strong><span>{registration.age}</span></p>
          <p><strong>{t("gender")}</strong><span>{registration.gender}</span></p>
          <p><strong>{t("healthCamp")}</strong><span>{registration.camp_name}</span></p>
          <p><strong>{t("status")}</strong><span>{registration.status}</span></p>
          <p><strong>Private portal token</strong><span>{registration.access_token}</span></p>
        </div>
        <section className="qr-box">
          <h2>{t("qrTitle")}</h2>
          <p>{t("qrHelp")}</p>
          {slipUrl && <QRCodeSVG value={slipUrl} size={240} level="M" fgColor="#0756a5" />}
          <p>{t("keepCode")}</p>
        </section>
        <div className="button-row">
          <a
            className="button button-whatsapp"
            href={`https://wa.me/91${registration.phone}?text=${encodeURIComponent(message)}`}
            rel="noreferrer"
            target="_blank"
          >
            {t("shareWhatsApp")}
          </a>
          <a className="button" href={`sms:${registration.phone}?body=${encodeURIComponent(message)}`}>
            {t("shareSms")}
          </a>
          <button className="button button-muted" onClick={() => window.print()} type="button">
            {t("printSlip")}
          </button>
        </div>
        <Link className="button button-secondary" href="/" style={{ width: "100%", marginTop: 14 }}>
          {t("backHome")}
        </Link>
        <Link className="button button-secondary" href="/portal/login" style={{ width: "100%", marginTop: 10 }}>
          Link this booking in the Patient Portal
        </Link>
        <p className="portal-muted" style={{ textAlign: "center" }}>
          Sign in, open My appointments, and enter the private token above. Keep it confidential.
        </p>
      </main>
    </>
  );
}
