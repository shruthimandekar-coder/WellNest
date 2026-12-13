import { NextResponse } from "next/server";
import { getPatientSession, hasPatientSession } from "@/lib/patient-session";
import { hasPatientPortalConfig } from "@/lib/env";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { patientProfileSchema } from "@/lib/patient-validation";
import { createSupabaseAdminClient } from "@/lib/supabase";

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
    return jsonError("Enter valid profile details.", 400);
  }

  const parsed = patientProfileSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message || "Check your profile details.", 400);
  }

  const client = createSupabaseAdminClient();
  const { data: current, error: readError } = await client.auth.admin.getUserById(session.userId);
  if (readError) {
    console.error("Could not load patient profile:", readError.message);
    return jsonError("Your profile could not be updated. Please try again later.", 500);
  }

  const { error } = await client.auth.admin.updateUserById(session.userId, {
    user_metadata: {
      ...current.user.user_metadata,
      full_name: parsed.data.fullName,
      phone: parsed.data.phone,
    },
  });

  if (error) {
    console.error("Could not update patient profile:", error.message);
    return jsonError("Your profile could not be updated. Please try again later.", 500);
  }

  session.fullName = parsed.data.fullName;
  session.phone = parsed.data.phone;
  await session.save();
  return NextResponse.json({ ok: true });
}
