import { redirect } from "next/navigation";
import { PatientAuthForm } from "@/components/patient-auth-form";
import { hasPatientPortalConfig } from "@/lib/env";
import { getPatientSession, hasPatientSession } from "@/lib/patient-session";

export const dynamic = "force-dynamic";

export default async function PatientSignupPage() {
  const configured = hasPatientPortalConfig();
  if (configured) {
    const session = await getPatientSession();
    if (hasPatientSession(session)) redirect("/portal");
  }

  return <PatientAuthForm configured={configured} mode="signup" />;
}
