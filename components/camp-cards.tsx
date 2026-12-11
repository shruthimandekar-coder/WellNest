"use client";

import Link from "next/link";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useLanguage } from "@/components/language-provider";

const programs = [
  { key: "doctor", description: "doctorDesc", image: "/consulation.jpeg", camp: "Doctor Consultation" },
  { key: "screening", description: "screeningDesc", image: "/free%20checkup.jpeg", camp: "Free Health Screening" },
  { key: "skin", description: "skinDesc", image: "/dermat.jpeg", camp: "Dermatology Care" },
  { key: "dental", description: "dentalDesc", image: "/dental.jpeg", camp: "Dental Care" },
  { key: "women", description: "womenDesc", image: "/women%20wellness.jpeg", camp: "Women's Care" },
  { key: "yoga", description: "yogaDesc", image: "/yoga%20program.jpeg", camp: "Yoga and Mindfulness" },
] as const;

export function CampCards() {
  const { t } = useLanguage();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <h1>{t("campsTitle")}</h1>
          <p>{t("campsDesc")}</p>
        </section>
        <section className="section">
          <div className="section-heading">
            <h2>{t("campsSubTitle")}</h2>
            <p>{t("campsSubDesc")}</p>
          </div>
          <div className="camp-grid">
            {programs.map((program) => (
              <article className="camp-card" key={program.camp}>
                <Image alt={t(program.key)} height={205} src={program.image} width={400} />
                <h3>{t(program.key)}</h3>
                <p>{t(program.description)}</p>
                <Link className="button" href="/register">{t("registerNow")}</Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
