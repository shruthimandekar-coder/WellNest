import { NextResponse } from "next/server";
import { getPatientSession } from "@/lib/patient-session";
import { hasPatientPortalConfig } from "@/lib/env";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { patientLoginSchema } from "@/lib/patient-validation";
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
    return jsonError("Enter a valid email and password.", 400);
  }

  const parsed = patientLoginSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Enter a valid email and password.", 400);
  }

  const { data, error } = await createSupabasePublicClient().auth.signInWithPassword(parsed.data);
  if (error || !data.user?.email || !data.session) {
    return jsonError("Email or password is incorrect. Please try again.", 401);
  }

  const session = await getPatientSession();
  session.userId = data.user.id;
  session.email = data.user.email;
  session.fullName = typeof data.user.user_metadata?.full_name === "string"
    ? data.user.user_metadata.full_name
    : "";
  session.phone = typeof data.user.user_metadata?.phone === "string"
    ? data.user.user_metadata.phone
    : "";
  await session.save();
  return NextResponse.json({ ok: true });
}
