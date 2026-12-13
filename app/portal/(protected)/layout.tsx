import { redirect } from "next/navigation";
import { PatientPortalShell } from "@/components/patient-portal-shell";
import { hasPatientPortalConfig } from "@/lib/env";
import { getPatientSession, hasPatientSession } from "@/lib/patient-session";

export const dynamic = "force-dynamic";

export default async function PatientPortalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  if (!hasPatientPortalConfig()) {
    return (
      <main className="center-state">
        <h1>Patient accounts are not configured.</h1>
        <p>Configure Supabase Auth and the server environment to use the patient portal.</p>
      </main>
    );
  }

  const session = await getPatientSession();
  if (!hasPatientSession(session)) redirect("/portal/login");

  return (
    <PatientPortalShell patient={{ fullName: session.fullName, email: session.email }}>
      {children}
    </PatientPortalShell>
  );
}
