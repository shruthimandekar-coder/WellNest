import "server-only";

import type { Registration } from "@/lib/registration";
import { createSupabaseAdminClient } from "@/lib/supabase";

export type PatientRegistration = Registration & {
  patient_id: string | null;
};

const registrationFields =
  "id, full_name, email, phone, age, gender, camp_name, status, access_token, patient_id";

export async function getPatientRegistrations(patientId: string): Promise<PatientRegistration[]> {
  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .select(registrationFields)
    .eq("patient_id", patientId)
    .order("id", { ascending: false });

  if (error) {
    console.error("Could not load patient registrations:", error.message);
    throw new Error("Your registrations could not be loaded. Please try again later.");
  }
  return data;
}

export async function getPatientRegistration(patientId: string, registrationId: number) {
  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .select(registrationFields)
    .eq("patient_id", patientId)
    .eq("id", registrationId)
    .maybeSingle();

  if (error) {
    console.error("Could not load patient registration details:", error.message);
    throw new Error("Registration details could not be loaded. Please try again later.");
  }
  return data;
}

export async function claimPatientRegistration(patientId: string, accessToken: string) {
  const client = createSupabaseAdminClient();
  const { data: registration, error: lookupError } = await client
    .from("register")
    .select("id, patient_id")
    .eq("access_token", accessToken)
    .maybeSingle();

  if (lookupError) {
    console.error("Could not verify patient registration token:", lookupError.message);
    throw new Error("The registration could not be verified. Please try again later.");
  }
  if (!registration) return { status: "not_found" as const };
  if (registration.patient_id === patientId) return { status: "claimed" as const };
  if (registration.patient_id !== null) return { status: "already_claimed" as const };

  const { data: claimed, error: claimError } = await client
    .from("register")
    .update({ patient_id: patientId })
    .eq("id", registration.id)
    .is("patient_id", null)
    .select("id")
    .maybeSingle();

  if (claimError) {
    console.error("Could not link patient registration:", claimError.message);
    throw new Error("The registration could not be linked. Please try again later.");
  }
  if (claimed) return { status: "claimed" as const };

  const { data: current, error: currentError } = await client
    .from("register")
    .select("patient_id")
    .eq("id", registration.id)
    .maybeSingle();

  if (currentError) {
    console.error("Could not verify patient registration ownership:", currentError.message);
    throw new Error("The registration could not be linked. Please try again later.");
  }
  return current?.patient_id === patientId
    ? { status: "claimed" as const }
    : { status: "already_claimed" as const };
}
