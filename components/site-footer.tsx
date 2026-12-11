"use client";

import { useLanguage } from "@/components/language-provider";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <p>© 2026 {t("footer")}</p>
      <p>{t("homeFooter")}</p>
    </footer>
  );
}
