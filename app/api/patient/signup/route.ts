import { NextResponse } from "next/server";
import { establishPatientSession } from "@/lib/patient-session";
import { hasPatientPortalConfig } from "@/lib/env";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { patientSignupSchema } from "@/lib/patient-validation";
import { createSupabaseAdminClient, createSupabasePublicClient } from "@/lib/supabase";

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

  const adminClient = createSupabaseAdminClient();
  const { error: createError } = await adminClient.auth.admin.createUser({
    email: parsed.data.email,
    password: parsed.data.password,
    email_confirm: true,
    user_metadata: { full_name: parsed.data.fullName },
  });

  if (createError?.code === "email_exists") {
    return jsonError("An account already exists for this email. Please sign in.", 409);
  } else if (createError) {
    console.error("Patient account creation failed:", createError.message);
    return jsonError("The account could not be created. Please check the details and try again.", 400);
  }

  const { data: signedIn, error: signInError } = await createSupabasePublicClient()
    .auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

  if (signInError || !signedIn.user?.email || !signedIn.session) {
    console.error("Patient account was created but automatic sign-in failed:", signInError?.message);
    return jsonError("Your account was created, but sign-in failed. Please sign in.", 503);
  }

  await establishPatientSession(signedIn.user);
  return NextResponse.json({ ok: true });
}
