"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { SiteIcon, type SiteIconName } from "@/components/site-icon";

const navigation: { href: string; label: string; icon: SiteIconName }[] = [
  { href: "/portal", label: "Dashboard", icon: "dashboard" },
  { href: "/portal/appointments", label: "My appointments", icon: "calendar" },
  { href: "/portal/medical-records", label: "Medical records", icon: "document" },
  { href: "/portal/medications", label: "Medications", icon: "pill" },
  { href: "/portal/lab-results", label: "Lab results", icon: "chart" },
  { href: "/portal/billing", label: "Billing", icon: "wallet" },
  { href: "/portal/messages", label: "Messages", icon: "message" },
];

export function PatientPortalShell({
  children,
  patient,
}: {
  children: ReactNode;
  patient: { fullName: string; email: string };
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");
  const currentPage = navigation.find((item) =>
    item.href === "/portal" ? pathname === item.href : pathname.startsWith(item.href),
  )?.label || "My profile";
  const initials = patient.fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || patient.email.slice(0, 1).toUpperCase();

  async function logout() {
    setError("");
    try {
      const response = await fetch("/api/patient/logout", { method: "POST" });
      if (!response.ok) {
        setError("You could not be signed out. Please try again.");
        return;
      }
      router.replace("/portal/login");
      router.refresh();
    } catch {
      setError("The server could not be reached. Please try again.");
    }
  }

  return (
    <div className="patient-portal">
      <aside className={`portal-sidebar${menuOpen ? " portal-sidebar-open" : ""}`}>
        <Link className="portal-logo" href="/portal">
          <span className="portal-logo-mark"><SiteIcon name="heart" /></span>
          <span>WellNest<small>Patient portal</small></span>
        </Link>
        <p className="portal-nav-label">YOUR HEALTH</p>
        <nav aria-label="Patient portal">
          {navigation.map((item) => {
            const active = item.href === "/portal"
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={`portal-nav-link${active ? " portal-nav-active" : ""}`}
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                <SiteIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="portal-sidebar-bottom">
          <Link
            aria-current={pathname === "/portal/profile" ? "page" : undefined}
            className={`portal-nav-link${pathname === "/portal/profile" ? " portal-nav-active" : ""}`}
            href="/portal/profile"
            onClick={() => setMenuOpen(false)}
          >
            <SiteIcon name="user" /><span>My profile</span>
          </Link>
          <button className="portal-nav-link portal-logout" onClick={() => void logout()} type="button">
            <SiteIcon name="logout" /><span>Log out</span>
          </button>
        </div>
        <div className="portal-sidebar-note">
          <SiteIcon name="shield" />
          <span>Your account is protected by secure sign-in.</span>
        </div>
      </aside>

      <div className="portal-main">
        <header className="portal-header">
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="portal-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <SiteIcon name="menu" />
          </button>
          <div className="portal-header-title">
            <span className="portal-breadcrumb">PATIENT PORTAL</span>
            <h1>{currentPage}</h1>
          </div>
          <div className="portal-header-actions">
            <Link aria-label="Messages and notifications" className="portal-icon-button" href="/portal/messages">
              <SiteIcon name="bell" />
            </Link>
            <Link className="button portal-book-button" href="/register">
              <SiteIcon name="plus" /> Register for a camp
            </Link>
            <details className="portal-user-menu">
              <summary aria-label="Open profile menu">
                <span className="portal-avatar">{initials}</span>
                <span className="portal-user-name">{patient.fullName || patient.email}</span>
                <SiteIcon name="chevron" />
              </summary>
              <div className="portal-user-dropdown">
                <span>{patient.email}</span>
                <Link href="/portal/profile">My profile</Link>
                <button onClick={() => void logout()} type="button">Log out</button>
              </div>
            </details>
          </div>
        </header>
        {error && <p className="alert portal-shell-alert" role="alert">{error}</p>}
        <main className="portal-content">{children}</main>
      </div>
    </div>
  );
}
