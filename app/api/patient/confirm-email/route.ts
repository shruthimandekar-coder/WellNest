import { NextResponse } from "next/server";
import { establishPatientSession } from "@/lib/patient-session";
import { hasPatientPortalConfig } from "@/lib/env";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { patientConfirmationSchema } from "@/lib/patient-validation";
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
    return jsonError("The confirmation link is invalid or expired.", 400);
  }

  const parsed = patientConfirmationSchema.safeParse(body);
  if (!parsed.success) return jsonError("The confirmation link is invalid or expired.", 400);

  const { data, error } = await createSupabasePublicClient().auth.getUser(parsed.data.accessToken);
  if (error || !data.user?.email || !data.user.email_confirmed_at) {
    return jsonError("The confirmation link is invalid or expired. Request a new one and try again.", 401);
  }

  await establishPatientSession(data.user);
  return NextResponse.json({ ok: true });
}
