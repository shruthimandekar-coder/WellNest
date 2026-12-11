"use client";

import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useLanguage } from "@/components/language-provider";

export default function HomePage() {
  const { t } = useLanguage();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">{t("heroTag")}</span>
              <h1>{t("heroTitle")}</h1>
              <p>{t("heroDescription")}</p>
              <div className="actions">
                <Link className="button" href="/register">{t("registerNow")}</Link>
                <Link className="button button-secondary" href="/camps">{t("exploreCamps")}</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="services">
          <div className="section-heading">
            <h2>{t("servicesTitle")}</h2>
            <p>{t("servicesIntro")}</p>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <span className="service-icon" aria-hidden="true">🩸</span>
              <h3>{t("blood")}</h3>
              <p>{t("bloodDesc")}</p>
            </article>
            <article className="service-card">
              <span className="service-icon" aria-hidden="true">👁️</span>
              <h3>{t("eye")}</h3>
              <p>{t("eyeDesc")}</p>
            </article>
            <article className="service-card">
              <span className="service-icon" aria-hidden="true">🩺</span>
              <h3>{t("general")}</h3>
              <p>{t("generalDesc")}</p>
            </article>
          </div>
        </section>
        <section className="about-band" id="about">
          <div className="about-inner">
            <h2>{t("aboutTitle")}</h2>
            <p>{t("aboutDesc")}</p>
          </div>
        </section>
        <section className="cta-band">
          <h2>{t("ctaTitle")}</h2>
          <p>{t("ctaDesc")}</p>
          <Link className="button" href="/register">{t("ctaButton")}</Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
