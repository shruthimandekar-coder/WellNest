import Link from "next/link";
import { PortalEmptyState } from "@/components/portal-empty-state";
import { SiteIcon } from "@/components/site-icon";
import { hasPatientPortalConfig } from "@/lib/env";
import { getPatientRegistrations } from "@/lib/patient-portal";
import { requirePatientSession } from "@/lib/patient-session";

export const dynamic = "force-dynamic";

export default async function PatientDashboardPage() {
  if (!hasPatientPortalConfig()) {
    return <p className="alert">Patient account access is not configured.</p>;
  }
  const patient = await requirePatientSession();
  const registrations = await getPatientRegistrations(patient.userId);
  const latest = registrations[0];
  const displayName = patient.fullName || latest?.full_name || patient.email;

  return (
    <>
      <section className="portal-welcome">
        <div>
          <span className="portal-eyebrow">YOUR WELLNESS, AT A GLANCE</span>
          <h2>Welcome back, {displayName.split(/\s+/)[0]}</h2>
          <p>View your linked health camp registrations and manage your account.</p>
        </div>
        <Link className="button" href="/register"><SiteIcon name="plus" /> Register for a camp</Link>
      </section>

      <section aria-label="Patient overview" className="portal-summary-grid">
        <article className="portal-summary-card portal-summary-next">
          <span className="portal-summary-icon"><SiteIcon name="calendar" /></span>
          <span className="portal-summary-label">Next appointment</span>
          {latest ? (
            <>
              <strong className="portal-summary-text">Not scheduled</strong>
              <span className="portal-summary-note">Your registration has no appointment date or time.</span>
              <Link className="portal-summary-link" href="/portal/appointments">View camp registrations <span aria-hidden="true">→</span></Link>
            </>
          ) : (
            <>
              <strong className="portal-summary-text">No linked registrations</strong>
              <span className="portal-summary-note">Register for a camp or link an existing booking.</span>
              <Link className="portal-summary-link" href="/portal/appointments">My appointments <span aria-hidden="true">→</span></Link>
            </>
          )}
        </article>
        <article className="portal-summary-card">
          <span className="portal-summary-icon"><SiteIcon name="pill" /></span>
          <span className="portal-summary-label">Active medications</span>
          <strong className="portal-summary-text">Not available</strong>
          <span className="portal-summary-note">WellNest does not store medication records.</span>
          <Link className="portal-summary-link" href="/portal/medications">Medication information <span aria-hidden="true">→</span></Link>
        </article>
        <article className="portal-summary-card">
          <span className="portal-summary-icon"><SiteIcon name="chart" /></span>
          <span className="portal-summary-label">Pending results</span>
          <strong className="portal-summary-text">Not available</strong>
          <span className="portal-summary-note">Lab results are not part of this service.</span>
          <Link className="portal-summary-link" href="/portal/lab-results">Lab results <span aria-hidden="true">→</span></Link>
        </article>
        <article className="portal-summary-card">
          <span className="portal-summary-icon"><SiteIcon name="message" /></span>
          <span className="portal-summary-label">Messages</span>
          <strong className="portal-summary-text">Not available</strong>
          <span className="portal-summary-note">There is no in-app inbox yet.</span>
          <Link className="portal-summary-link" href="/portal/messages">Messages <span aria-hidden="true">→</span></Link>
        </article>
      </section>

      <div className="portal-dashboard-grid">
        <section className="portal-panel">
          <div className="portal-panel-heading">
            <div><span className="portal-eyebrow">YOUR BOOKINGS</span><h2>Health camp registrations</h2></div>
            <Link href="/portal/appointments">View all</Link>
          </div>
          {registrations.length > 0 ? (
            <div className="portal-appointment-list">
              {registrations.slice(0, 3).map((registration) => (
                <article className="portal-appointment-row" key={registration.id}>
                  <span className="portal-appointment-icon"><SiteIcon name="calendar" /></span>
                  <div className="portal-appointment-info">
                    <strong>{registration.camp_name}</strong>
                    <span>Camp date and organizer are not recorded</span>
                  </div>
                  <span className={`portal-status portal-status-${registration.status.toLowerCase()}`}>
                    {registration.status}
                  </span>
                  <Link aria-label={`View ${registration.camp_name} registration`} className="portal-row-link" href={`/portal/appointments/${registration.id}`}>
                    <SiteIcon name="chevron" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <PortalEmptyState icon="calendar" title="No camp bookings linked">
              After creating an account, link a registration with the private token from its registration slip.
            </PortalEmptyState>
          )}
        </section>

        <section className="portal-panel portal-quick-actions">
          <div className="portal-panel-heading">
            <div><span className="portal-eyebrow">GET STARTED</span><h2>Quick actions</h2></div>
          </div>
          <Link className="portal-action-link" href="/register">
            <span className="portal-action-icon"><SiteIcon name="plus" /></span>
            <span><strong>Register for a health camp</strong><small>Explore WellNest camp registration</small></span>
            <SiteIcon name="chevron" />
          </Link>
          <Link className="portal-action-link" href="/portal/appointments">
            <span className="portal-action-icon"><SiteIcon name="document" /></span>
            <span><strong>View camp bookings</strong><small>See or link your registrations</small></span>
            <SiteIcon name="chevron" />
          </Link>
          <Link className="portal-action-link" href="/portal/profile">
            <span className="portal-action-icon"><SiteIcon name="user" /></span>
            <span><strong>Update your profile</strong><small>Manage your account details</small></span>
            <SiteIcon name="chevron" />
          </Link>
        </section>
      </div>

      <section className="portal-panel portal-metrics-panel">
        <div className="portal-panel-heading">
          <div><span className="portal-eyebrow">HEALTH OVER TIME</span><h2>Health metrics</h2></div>
        </div>
        <PortalEmptyState icon="chart" title="No health readings available">
          WellNest does not collect blood pressure, heart rate, or other clinical measurements. No readings or charts are shown until verified data is supported.
        </PortalEmptyState>
      </section>

      <div className="portal-dashboard-grid">
        <section className="portal-panel">
          <div className="portal-panel-heading">
            <div><span className="portal-eyebrow">LABORATORY</span><h2>Recent lab results</h2></div>
            <Link href="/portal/lab-results">View results</Link>
          </div>
          <PortalEmptyState icon="chart" title="Lab results are not available">
            WellNest does not currently store laboratory reports or result statuses.
          </PortalEmptyState>
        </section>
        <section className="portal-panel">
          <div className="portal-panel-heading">
            <div><span className="portal-eyebrow">MEDICATIONS</span><h2>Current medications</h2></div>
            <Link href="/portal/medications">View medications</Link>
          </div>
          <PortalEmptyState icon="pill" title="Medication records are not available">
            No prescriptions or medication recommendations are created or stored in WellNest.
          </PortalEmptyState>
        </section>
      </div>
    </>
  );
}
