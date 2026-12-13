"use client";

import Link from "next/link";
import { useState, type ChangeEvent } from "react";
import { useLanguage, type Language } from "@/components/language-provider";

export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  function changeLanguage(event: ChangeEvent<HTMLSelectElement>) {
    setLanguage(event.target.value as Language);
  }

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/">WellNest</Link>
        <button
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          ☰
        </button>
        <nav className="nav-links" data-open={menuOpen}>
          <Link href="/">{t("home")}</Link>
          <Link href="/#services">{t("campsNav")}</Link>
          <Link href="/camps">{t("explore")}</Link>
          <Link href="/#about">{t("about")}</Link>
          <Link href="/register">{t("register")}</Link>
          <Link href="/portal/login">Patient Portal</Link>
          <Link href="/admin">{t("admin")}</Link>
          <label className="sr-only" htmlFor="languageSelect">Select language</label>
          <select
            aria-label="Select language"
            className="language-select"
            id="languageSelect"
            onChange={changeLanguage}
            value={language}
          >
            <option value="en">English</option>
            <option value="kn">ಕನ್ನಡ</option>
            <option value="hi">हिन्दी</option>
          </select>
        </nav>
      </div>
    </header>
  );
}
