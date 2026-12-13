import { NextResponse } from "next/server";
import { getPatientSession } from "@/lib/patient-session";
import { hasPatientPortalConfig } from "@/lib/env";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { getPatientEmailRedirectUrl } from "@/lib/patient-auth";
import { patientSignupSchema } from "@/lib/patient-validation";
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
    return jsonError("Enter valid account details.", 400);
  }

  const parsed = patientSignupSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message || "Check your account details.", 400);
  }

  const { data, error } = await createSupabasePublicClient().auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: getPatientEmailRedirectUrl(request),
    },
  });

  if (error) {
    console.error("Patient account signup failed:", error.message);
    return jsonError("The account could not be created. Please check the details and try again.", 400);
  }

  if (data.session && data.user?.email) {
    const session = await getPatientSession();
    session.userId = data.user.id;
    session.email = data.user.email;
    session.fullName = parsed.data.fullName;
    session.phone = "";
    await session.save();
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: true, confirmationRequired: true });
}
