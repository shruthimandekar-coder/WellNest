import { NextResponse } from "next/server";
import { hasSupabaseAdminConfig } from "@/lib/env";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { jsonError, requireSameOrigin } from "@/lib/http";
import { isRegistrationStatus } from "@/lib/registration";
import { createSupabaseAdminClient } from "@/lib/supabase";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  if (!await isAdminAuthenticated()) return jsonError("Admin login required.", 401);
  if (!hasSupabaseAdminConfig()) return jsonError("Supabase admin access is not configured.", 503);

  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isSafeInteger(id) || id < 1) return jsonError("Invalid registration ID.", 400);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid status update.", 400);
  }
  if (
    typeof body !== "object" ||
    body === null ||
    !("status" in body) ||
    !isRegistrationStatus(body.status)
  ) {
    return jsonError("Select a valid registration status.", 400);
  }

  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .update({ status: body.status })
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error) {
    console.error("Could not update registration status:", error.message);
    return jsonError("Status could not be updated. Please try again later.", 500);
  }
  if (!data) return jsonError("Registration not found.", 404);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  if (!await isAdminAuthenticated()) return jsonError("Admin login required.", 401);
  if (!hasSupabaseAdminConfig()) return jsonError("Supabase admin access is not configured.", 503);

  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isSafeInteger(id) || id < 1) return jsonError("Invalid registration ID.", 400);

  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error) {
    console.error("Could not delete registration:", error.message);
    return jsonError("Registration could not be deleted. Please try again later.", 500);
  }
  if (!data) return jsonError("Registration not found.", 404);
  return NextResponse.json({ ok: true });
}
