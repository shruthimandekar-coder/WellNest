import { NextResponse } from "next/server";
import { getPatientEmailRedirectUrl } from "@/lib/patient-auth";
import { hasPatientPortalConfig } from "@/lib/env";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { patientEmailSchema } from "@/lib/patient-validation";
import { createSupabasePublicClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  if (!hasPatientPortalConfig()) {
    return jsonError("Patient account access is not configured.", 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Enter a valid email address.", 400);
  }

  const parsed = patientEmailSchema.safeParse(body);
  if (!parsed.success) return jsonError("Enter a valid email address.", 400);

  const { error } = await createSupabasePublicClient().auth.resend({
    type: "signup",
    email: parsed.data.email,
    options: { emailRedirectTo: getPatientEmailRedirectUrl(request) },
  });

  if (error) {
    console.error("Could not resend patient confirmation email:", error.message);
    return jsonError("A confirmation email could not be sent. Please try again later.", 400);
  }
  return NextResponse.json({ ok: true });
}
