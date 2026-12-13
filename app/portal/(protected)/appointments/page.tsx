import Link from "next/link";
import { PatientRegistrationClaimForm } from "@/components/patient-registration-claim-form";
import { PortalEmptyState } from "@/components/portal-empty-state";
import { SiteIcon } from "@/components/site-icon";
import { hasPatientPortalConfig } from "@/lib/env";
import { getPatientRegistrations } from "@/lib/patient-portal";
import { requirePatientSession } from "@/lib/patient-session";

export const dynamic = "force-dynamic";

export default async function PatientAppointmentsPage() {
  if (!hasPatientPortalConfig()) return <p className="alert">Patient account access is not configured.</p>;
  const patient = await requirePatientSession();
  const registrations = await getPatientRegistrations(patient.userId);

  return (
    <>
      <section className="portal-page-intro">
        <span className="portal-eyebrow">YOUR BOOKINGS</span>
        <h2>My appointments</h2>
        <p>WellNest currently supports health camp registrations. Appointment times and clinician details are not part of the registration record.</p>
      </section>
      <PatientRegistrationClaimForm />
      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><span className="portal-eyebrow">LINKED TO YOUR ACCOUNT</span><h2>Health camp registrations</h2></div>
          <Link href="/register">Register for a camp</Link>
        </div>
        {registrations.length > 0 ? (
          <div className="portal-appointment-list">
            {registrations.map((registration) => (
              <article className="portal-appointment-row portal-appointment-card" key={registration.id}>
                <span className="portal-appointment-icon"><SiteIcon name="calendar" /></span>
                <div className="portal-appointment-info">
                  <strong>{registration.camp_name}</strong>
                  <span>Registration #{registration.id} · Date and time not recorded</span>
                </div>
                <span className={`portal-status portal-status-${registration.status.toLowerCase()}`}>
                  {registration.status}
                </span>
                <Link className="button button-secondary portal-detail-button" href={`/portal/appointments/${registration.id}`}>
                  View details
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <PortalEmptyState icon="calendar" title="No registrations linked yet">
            Link a booking with its private registration token, or register for an upcoming health camp.
          </PortalEmptyState>
        )}
      </section>
    </>
  );
}
