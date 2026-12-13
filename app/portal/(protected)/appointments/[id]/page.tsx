import Link from "next/link";
import { notFound } from "next/navigation";
import { hasPatientPortalConfig } from "@/lib/env";
import { getPatientRegistration } from "@/lib/patient-portal";
import { requirePatientSession } from "@/lib/patient-session";

export const dynamic = "force-dynamic";

export default async function PatientRegistrationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!hasPatientPortalConfig()) return <p className="alert">Patient account access is not configured.</p>;
  const patient = await requirePatientSession();
  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isSafeInteger(id) || id < 1) notFound();

  const registration = await getPatientRegistration(patient.userId, id);
  if (!registration) notFound();

  return (
    <section className="portal-panel portal-detail-panel">
      <div className="portal-panel-heading">
        <div><span className="portal-eyebrow">HEALTH CAMP REGISTRATION</span><h2>{registration.camp_name}</h2></div>
        <span className={`portal-status portal-status-${registration.status.toLowerCase()}`}>
          {registration.status}
        </span>
      </div>
      <div className="portal-detail-list">
        <p><strong>Registration ID</strong><span>{registration.id}</span></p>
        <p><strong>Patient name</strong><span>{registration.full_name}</span></p>
        <p><strong>Email</strong><span>{registration.email}</span></p>
        <p><strong>Phone</strong><span>{registration.phone}</span></p>
        <p><strong>Age</strong><span>{registration.age}</span></p>
        <p><strong>Gender</strong><span>{registration.gender}</span></p>
        <p><strong>Camp date and time</strong><span>Not provided in the registration record</span></p>
        <p><strong>Doctor or organizer</strong><span>Not provided in the registration record</span></p>
      </div>
      <div className="portal-detail-actions">
        <Link className="button button-secondary" href={`/registration-slip/${registration.access_token}`}>
          Open registration slip
        </Link>
        <Link className="portal-text-link" href="/portal/appointments">Back to my appointments</Link>
      </div>
    </section>
  );
}
