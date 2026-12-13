import { PatientProfileForm } from "@/components/patient-profile-form";
import { hasPatientPortalConfig } from "@/lib/env";
import { getPatientRegistrations } from "@/lib/patient-portal";
import { requirePatientSession } from "@/lib/patient-session";

export const dynamic = "force-dynamic";

export default async function PatientProfilePage() {
  if (!hasPatientPortalConfig()) return <p className="alert">Patient account access is not configured.</p>;
  const patient = await requirePatientSession();
  const registrations = await getPatientRegistrations(patient.userId);
  const latest = registrations[0];

  return (
    <>
      <section className="portal-page-intro">
        <span className="portal-eyebrow">ACCOUNT SETTINGS</span>
        <h2>My profile</h2>
        <p>Update the details saved to your patient account or change your password.</p>
      </section>
      <PatientProfileForm
        email={patient.email}
        fullName={patient.fullName || latest?.full_name || ""}
        phone={patient.phone || latest?.phone || ""}
      />
    </>
  );
}
