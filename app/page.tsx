"use client";

import Link from "next/link";
import Image from "next/image";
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
              <h1>
                {t("heroTitle")} <span className="hero-title-accent">{t("heroTitleAccent")}</span>
              </h1>
              <p>{t("heroDescription")}</p>
              <div className="actions">
                <Link className="button" href="/camps">{t("exploreCamps")}</Link>
                <Link className="button button-secondary" href="/#services">{t("ourServices")}</Link>
              </div>
              <Link className="hero-register-link" href="/register">
                {t("registerNow")} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <figure className="hero-visual">
              <div className="hero-image-frame">
                <Image
                  alt="A healthcare professional speaking with a patient during a consultation"
                  className="hero-image"
                  fill
                  priority
                  sizes="(max-width: 720px) 90vw, (max-width: 1100px) 44vw, 500px"
                  src="/consulation.jpeg"
                />
              </div>
              <span aria-hidden="true" className="hero-ornament hero-ornament-heart">
                <svg fill="none" viewBox="0 0 32 32">
                  <path d="M27 11.5c0 7.1-11 14-11 14s-11-6.9-11-14A5.7 5.7 0 0 1 16 8.6a5.7 5.7 0 0 1 11 2.9Z" />
                </svg>
              </span>
              <span aria-hidden="true" className="hero-ornament hero-ornament-cross">
                <svg fill="none" viewBox="0 0 32 32">
                  <path d="M13 5h6v8h8v6h-8v8h-6v-8H5v-6h8V5Z" />
                </svg>
              </span>
              <span aria-hidden="true" className="hero-ornament hero-ornament-stethoscope">
                <svg fill="none" viewBox="0 0 32 32">
                  <path d="M8 5v8a7 7 0 0 0 14 0V5M8 5H6a2 2 0 0 0-2 2v2m18-4h2a2 2 0 0 1 2 2v2m-11 9v3a5 5 0 0 0 10 0v-1" />
                  <circle cx="25" cy="16" r="2" />
                </svg>
              </span>
            </figure>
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
