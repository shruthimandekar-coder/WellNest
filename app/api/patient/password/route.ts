import { NextResponse } from "next/server";
import { getPatientSession, hasPatientSession } from "@/lib/patient-session";
import { hasPatientPortalConfig } from "@/lib/env";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { patientPasswordSchema } from "@/lib/patient-validation";
import { createSupabasePublicClient } from "@/lib/supabase";

export async function PUT(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const session = await getPatientSession();
  if (!hasPatientSession(session)) return jsonError("Patient login required.", 401);
  if (!hasPatientPortalConfig()) return jsonError("Patient account access is not configured.", 503);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Enter a valid current and new password.", 400);
  }

  const parsed = patientPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message || "Check your password details.", 400);
  }

  const client = createSupabasePublicClient();
  const { data: signedIn, error: signInError } = await client.auth.signInWithPassword({
    email: session.email,
    password: parsed.data.currentPassword,
  });

  if (signInError || signedIn.user?.id !== session.userId) {
    return jsonError("The current password is incorrect.", 400);
  }

  const { error } = await client.auth.updateUser({ password: parsed.data.newPassword });
  if (error) {
    console.error("Could not update patient password:", error.message);
    return jsonError("Your password could not be changed. Please try again later.", 500);
  }

  return NextResponse.json({ ok: true });
}
