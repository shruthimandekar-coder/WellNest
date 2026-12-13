import { NextResponse } from "next/server";
import { getPatientSession, hasPatientSession } from "@/lib/patient-session";
import { hasPatientPortalConfig } from "@/lib/env";
import { claimPatientRegistration } from "@/lib/patient-portal";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { patientRegistrationClaimSchema } from "@/lib/patient-validation";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const session = await getPatientSession();
  if (!hasPatientSession(session)) return jsonError("Patient login required.", 401);
  if (!hasPatientPortalConfig()) return jsonError("Patient account access is not configured.", 503);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Enter a valid registration token.", 400);
  }

  const parsed = patientRegistrationClaimSchema.safeParse(body);
  if (!parsed.success) return jsonError("Enter a valid registration token.", 400);

  let result: Awaited<ReturnType<typeof claimPatientRegistration>>;
  try {
    result = await claimPatientRegistration(session.userId, parsed.data.accessToken);
  } catch {
    return jsonError("The registration could not be linked. Please try again later.", 500);
  }
  if (result.status === "not_found") {
    return jsonError("No registration was found for that token.", 404);
  }
  if (result.status === "already_claimed") {
    return jsonError("That registration is already linked to a patient account.", 409);
  }
  return NextResponse.json({ ok: true });
}
